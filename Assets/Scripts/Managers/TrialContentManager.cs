using UnityEngine;
using System.Collections.Generic;
using System.Threading.Tasks;
using YVTC.Data;
using System;
using UnityEngine.SceneManagement;
using System.Linq;

namespace YVTC.Managers
{
    [Serializable]
    public class TrialContent
    {
        public List<StudySetData> trialSets;
    }

    public class TrialManager : MonoBehaviour
    {
        private static TrialManager instance;
        public static TrialManager Instance
        {
            get
            {
                if (instance == null)
                {
                    GameObject go = new GameObject("TrialManager");
                    instance = go.AddComponent<TrialManager>();
                    DontDestroyOnLoad(go);
                }
                return instance;
            }
        }

        private void Awake()
        {
            // Clear any existing trial data when starting fresh
            DeleteTrialUserData();
        }

        private void DeleteTrialUserData()
        {
            try
            {
                string filePath = System.IO.Path.Combine(Application.persistentDataPath, "UserData", "trial_user.json");
                if (System.IO.File.Exists(filePath))
                {
                    System.IO.File.Delete(filePath);
                    Debug.Log("Deleted existing trial user data");
                }
            }
            catch (Exception e)
            {
                Debug.LogError($"Error deleting trial user data: {e.Message}");
            }
        }

        public async Task StartTrialMode()
        {
            try
            {
                Debug.Log("Starting trial mode initialization...");
                
                // Load trial content from JSON file in Resources
                TextAsset jsonFile = Resources.Load<TextAsset>("TrialContent");
                if (jsonFile == null)
                {
                    Debug.LogError("Trial content JSON file not found in Resources folder! Make sure TrialContent.json exists in a Resources folder.");
                    return;
                }

                Debug.Log($"Loaded trial content JSON. Content preview: {jsonFile.text.Substring(0, Mathf.Min(200, jsonFile.text.Length))}");

                var trialContent = JsonUtility.FromJson<TrialContent>(jsonFile.text);
                if (trialContent?.trialSets == null || trialContent.trialSets.Count == 0)
                {
                    Debug.LogError($"Failed to parse trial content or no trial sets found. Content validity: {(trialContent != null ? "Content parsed" : "Failed to parse")}, Sets: {(trialContent?.trialSets != null ? trialContent.trialSets.Count.ToString() : "null")}");
                    return;
                }

                Debug.Log($"Successfully parsed {trialContent.trialSets.Count} trial sets");
                
                // Save trial sets to local storage
                foreach (var studySet in trialContent.trialSets)
                {
                    Debug.Log($"Processing study set: ID={studySet.setId}, Title={studySet.title}, Questions={studySet.questions?.Count ?? 0}");
                    if (studySet.questions != null && studySet.questions.Any())
                    {
                        Debug.Log($"First question preview: {studySet.questions[0].questionText}");
                    }
                    await LocalStorageManager.Instance.SaveStudySet(studySet.setId, studySet);
                }

                DateTime currentTime = DateTime.UtcNow;
                Debug.Log($"Creating trial user data at {currentTime}");

                // Create trial user data
                var userData = new UserData
                {
                    userId = "trial_user",
                    activeStudySets = trialContent.trialSets.ConvertAll(set => set.setId),
                    inactiveStudySets = new List<string>(),
                    selectedStudySets = trialContent.trialSets.ConvertAll(set => set.setId),
                    lastLogin = currentTime,
                    lastStudyDate = currentTime,
                    updatedAt = currentTime,
                    
                    profile = new ProfileData
                    {
                        displayName = "Trial User",
                        dailyGoal = 10,
                        preferredStudyTime = "anytime"
                    },

                    progress = new ProgressData
                    {
                        studySetProgress = new Dictionary<string, StudySetProgress>()
                    },

                    settings = new SettingsData
                    {
                        dailyReminder = true,
                        darkMode = false,
                        reminderTime = "09:00",
                        soundEffects = true,
                        weeklyReport = true
                    },

                    statistics = new StatisticsData
                    {
                        averageSessionLength = 0,
                        totalCorrect = 0,
                        totalQuestions = 0,
                        totalStudyTime = 0,
                        preferredStudyTimes = new PreferredStudyTimes(),
                        streaks = new Streaks { current = 0, best = 0 },
                        history = new List<StudySession>()
                    }
                };

                Debug.Log($"Initializing progress for {trialContent.trialSets.Count} study sets");

                // Initialize progress tracking
                foreach (var studySet in trialContent.trialSets)
                {
                    userData.progress.studySetProgress[studySet.setId] = new StudySetProgress
                    {
                        averageResponseTime = 0,
                        completedQuestions = new List<string>(),
                        correctAnswers = 0,
                        lastAccessed = currentTime,
                        masteryLevel = 0,
                        startDate = currentTime,
                        totalAttempts = 0,
                        questionMetrics = new Dictionary<string, QuestionMetrics>()
                    };

                    foreach (var question in studySet.questions)
                    {
                        userData.progress.studySetProgress[studySet.setId].questionMetrics[question.id] = new QuestionMetrics
                        {
                            questionId = question.id,
                            attempts = new List<AttemptData>(),
                            easeFactor = 2.5f,
                            interval = 1,
                            nextReviewDate = currentTime,
                            mastery = 0
                        };
                    }
                }

                Debug.Log("Saving trial user data...");
                await LocalStorageManager.Instance.SaveUserData(userData);

                // Verify the save was successful
                var verifyUserData = await LocalStorageManager.Instance.LoadUserData("trial_user");
                Debug.Log($"Verification - User data saved: {(verifyUserData != null ? "Success" : "Failed")}");
                if (verifyUserData != null)
                {
                    Debug.Log($"Verified user data has {verifyUserData.activeStudySets.Count} active sets");
                    foreach (var setId in verifyUserData.activeStudySets)
                    {
                        var verifySet = await LocalStorageManager.Instance.LoadStudySet(setId, false);
                        Debug.Log($"Verified study set {setId}: {(verifySet != null ? $"Found with {verifySet.questions?.Count ?? 0} questions" : "Not found")}");
                    }
                }

                // Set theme
                PlayerPrefs.SetString("SelectedTheme", "Pirate");
                PlayerPrefs.Save();
                Debug.Log("Set theme to Pirate");

                // Load level scene
                Debug.Log("Loading LevelScene...");
                SceneManager.LoadScene("LevelScene");
            }
            catch (Exception e)
            {
                Debug.LogError($"Error in StartTrialMode: {e.Message}");
                Debug.LogError($"Stack trace: {e.StackTrace}");
            }
        }
    }
}
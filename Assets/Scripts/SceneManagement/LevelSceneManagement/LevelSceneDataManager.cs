using UnityEngine;
using UnityEngine.UI;
using UnityEngine.SceneManagement;
using System.Collections;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using YVTC.Data;
using YVTC.Managers;
using YVTC.UI;
using Firebase.Firestore;
using Firebase.Auth;

namespace YVTC.SceneManagement 
{
    public class LevelSceneDataManager : MonoBehaviour
    {
        [Header("Theme References")]
        [SerializeField] private ThemeData currentTheme;
        [SerializeField] private GameObject pathingParent;
        
        [Header("Level Settings")]
        [SerializeField] private bool useMultipleQuestionsPerLevel = true;
        [SerializeField] private int questionsPerLevel = 5;
        
        [Header("UI References")]
        [SerializeField] private GameObject levelButtonPrefab;
        [SerializeField] private Transform buttonContainer;
        [SerializeField] private RectTransform canvasRectTransform;
        [SerializeField] private Camera mainCamera;

        private FirebaseFirestore db;
        private FirebaseAuth auth;
        private List<QuestionDataStorage> allQuestions = new List<QuestionDataStorage>();
        private UserData userData;

        private void Start()
        {
            db = FirebaseFirestore.DefaultInstance;
            auth = FirebaseAuth.DefaultInstance;
            if (mainCamera == null) mainCamera = Camera.main;
            
            string themeName = PlayerPrefs.GetString("SelectedTheme");
            currentTheme = Resources.Load<ThemeData>($"Themes/{themeName}ThemeData");
            
            StartCoroutine(DelayedStart());
        }

        private IEnumerator DelayedStart()
        {
            yield return new WaitForSeconds(0.5f);
            yield return LoadActiveTopicsAndCreateButtons();
        }

private async Task LoadActiveTopicsAndCreateButtons()
{
    try
    {
        Debug.Log("Starting LoadActiveTopicsAndCreateButtons");

        // Check for logged in user first
        string userId = auth.CurrentUser?.UserId;
        bool isTrialUser = false;

        if (!string.IsNullOrEmpty(userId))
        {
            Debug.Log($"Found logged in user: {userId}");
            userData = await LocalStorageManager.Instance.LoadUserData(userId);
            
            if (userData == null)
            {
                Debug.LogError("Could not load user data for logged in user");
                return;
            }
            Debug.Log($"Loaded user data for logged in user: {userId}");
        }
        else
        {
            // Only check for trial user if no logged in user
            userData = await LocalStorageManager.Instance.LoadUserData("trial_user");
            if (userData == null)
            {
                Debug.LogError("No logged in user or trial user found");
                return;
            }
            isTrialUser = true;
            Debug.Log("Using trial user data");
        }

        // Verify theme data
        Debug.Log($"Current theme: {(currentTheme != null ? currentTheme.name : "null")}");
        Debug.Log($"Button positions: {(currentTheme?.buttonPositions != null ? currentTheme.buttonPositions.Count.ToString() : "null")}");

        if (currentTheme == null || currentTheme.buttonPositions == null || 
            currentTheme.buttonPositions.Count < 2)
        {
            Debug.LogError("Theme data or button positions not properly set up!");
            return;
        }

        Debug.Log($"Loading for {(isTrialUser ? "trial user" : "regular user")} with {userData.activeStudySets.Count} active sets");

        // Calculate total buttons needed across all study sets
        int totalButtons = 0;
        foreach (string setId in userData.activeStudySets)
        {
            var studySet = await LocalStorageManager.Instance.LoadStudySet(setId, true);
            if (studySet?.questions != null)
            {
                int buttonsForThisSet = Mathf.CeilToInt((float)studySet.questions.Count / questionsPerLevel);
                totalButtons += buttonsForThisSet;
                Debug.Log($"Study set {setId} needs {buttonsForThisSet} buttons for {studySet.questions.Count} questions");
            }
        }

        // Calculate position indices for all buttons
        List<int> positionIndices = CalculateButtonPositionIndices(
            totalButtons, 
            currentTheme.buttonPositions.Count
        );

        Debug.Log($"Calculated {positionIndices.Count} position indices for {totalButtons} total buttons");

        int buttonIndex = 0;
        foreach (string setId in userData.activeStudySets)
        {
            Debug.Log($"\nLoading study set: {setId}");
            var studySetData = await LocalStorageManager.Instance.LoadStudySet(setId, true);
            if (studySetData == null)
            {
                Debug.LogError($"Could not load study set {setId}");
                continue;
            }

            Debug.Log($"Successfully loaded study set: {setId}");
            Debug.Log($"Title: {studySetData.title}");
            Debug.Log($"Questions count: {studySetData.questions?.Count ?? 0}");

            var progress = userData.progress.studySetProgress.ContainsKey(setId) 
                ? userData.progress.studySetProgress[setId] 
                : new StudySetProgress();

            // Calculate how many buttons we need for this study set
            int totalQuestions = studySetData.questions.Count;
            int buttonsNeeded = Mathf.CeilToInt((float)totalQuestions / questionsPerLevel);
            Debug.Log($"Creating {buttonsNeeded} buttons for {totalQuestions} questions");

            for (int i = 0; i < buttonsNeeded; i++)
            {
                // Get the questions for this level
                var questionsForThisLevel = studySetData.questions
                    .Skip(i * questionsPerLevel)
                    .Take(questionsPerLevel)
                    .ToList();

                int positionIndex = positionIndices[buttonIndex];
                Debug.Log($"Creating button {buttonIndex} (Level {i + 1}) at position index {positionIndex}");

                string levelTitle = buttonsNeeded > 1 
                    ? $"{studySetData.title} - Level {i + 1}" 
                    : studySetData.title;

                await CreateLevelButton(
                    levelTitle,
                    buttonIndex,
                    positionIndex,
                    totalButtons,
                    questionsForThisLevel,
                    progress
                );
                
                buttonIndex++;
            }
        }
    }
    catch (System.Exception e)
    {
        Debug.LogError($"Error loading active topics: {e.Message}");
        Debug.LogError($"Stack trace: {e.StackTrace}");
    }
}

        private List<int> CalculateButtonPositionIndices(int buttonCount, int totalPositions)
        {
            List<int> indices = new List<int>();
            
            if (buttonCount <= 0 || totalPositions < 2)
            {
                return indices;
            }

            // Always use first and last positions
            if (buttonCount == 1)
            {
                indices.Add(0); // If only one button, place it at the start
                return indices;
            }
            
            if (buttonCount == 2)
            {
                indices.Add(0);
                indices.Add(totalPositions - 1);
                return indices;
            }

            // For more than 2 buttons, distribute them evenly
            indices.Add(0); // First button always at start

            // Calculate middle positions
            int remainingButtons = buttonCount - 2; // Subtract first and last buttons
            float step = (totalPositions - 1) / (float)(buttonCount - 1);
            
            for (int i = 1; i < buttonCount - 1; i++)
            {
                int index = Mathf.RoundToInt(i * step);
                indices.Add(index);
            }

            indices.Add(totalPositions - 1); // Last button always at end

            return indices;
        }

        private async Task CreateLevelButton(
            string title, 
            int buttonIndex, 
            int positionIndex,
            int totalButtons, 
            List<QuestionDataStorage> questions, 
            StudySetProgress progress)
        {
            if (buttonContainer == null || levelButtonPrefab == null) return;

            GameObject buttonObj = Instantiate(levelButtonPrefab, buttonContainer);
            RectTransform rectTransform = buttonObj.GetComponent<RectTransform>();

            // Get the position from theme data
            Vector3 position = currentTheme.buttonPositions[positionIndex];
            Debug.Log($"Button {buttonIndex} using position index {positionIndex}");
            Debug.Log($"Raw position from theme: {position}");

            // Since these coordinates are already in canvas space, directly use them
            rectTransform.anchoredPosition = new Vector2(position.x, position.y);
            Debug.Log($"Set anchored position to: {rectTransform.anchoredPosition}");

            // Setup the button with only the level number
            buttonObj.GetComponent<LevelButton>()?.Setup(
                (buttonIndex + 1).ToString(), // Only pass the level number as a string
                buttonIndex + 1,
                questions.Count,
                CalculateCompletionRate(questions, progress),
                CalculateMasteryRate(questions, progress),
                () => OnLevelSelected(questions)
            );
        }

        private float CalculateCompletionRate(List<QuestionDataStorage> questions, StudySetProgress progress)
        {
            if (questions.Count == 0) return 0f;

            int completedCount = questions.Count(q => 
                progress.questionMetrics.ContainsKey(q.id) && 
                progress.questionMetrics[q.id].attempts.Any());

            return (float)completedCount / questions.Count * 100f;
        }

        private float CalculateMasteryRate(List<QuestionDataStorage> questions, StudySetProgress progress)
        {
            if (questions.Count == 0) return 0f;

            float totalMastery = questions.Sum(q =>
            {
                if (progress.questionMetrics.TryGetValue(q.id, out var metrics))
                {
                    return metrics.mastery;
                }
                return 0f;
            });

            return (totalMastery / questions.Count) * 100f;
        }

        private void OnLevelSelected(List<QuestionDataStorage> questions)
        {
            LocalStorageManager.Instance.SaveActiveLevelQuestions(questions);
            Debug.Log($"Saved {questions.Count} questions for selected study set in optimized order: {string.Join(", ", questions.Select(q => q.id))}");
            SceneManager.LoadScene("GameScene");
        }
    }
}
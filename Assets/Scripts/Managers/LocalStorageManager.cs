using UnityEngine;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using YVTC.Data;
using Firebase.Firestore;
using Firebase.Auth;
using System.Threading.Tasks;
using System;
using Newtonsoft.Json;

[Serializable]
public class StudySetOrderData
{
    public Dictionary<string, List<string>> studySetOrders = new Dictionary<string, List<string>>();
    public long lastUpdated;
}

namespace YVTC.Managers
{
   public class LocalStorageManager : MonoBehaviour
   {
       private static LocalStorageManager instance;
       private string questionsDirectory;
       private string topicsDirectory;
       private string analyticsDirectory;
       private const string TOPICS_FILE = "selected_topics.json";
       private const string USER_TOPICS_FILE = "user_topics.json";
       private const string ACTIVE_LEVEL_FILE = "active_level.json";
       private const string LEVEL_CONFIG_FILE = "level_config.json";
       private const string RATING_HISTORY_FILE = "rating_history.json";
        private const string USER_DATA_FOLDER = "UserData";
        private const string STUDY_ORDER_FILE = "study_sets_order.json";
        private string userDataPath;

       [System.Serializable]
       private class LevelConfig
       {
           public bool useMultipleQuestionsPerLevel = true;
           public int questionsPerLevel = 5;
       }

       [System.Serializable]
       private class RatingHistoryData
       {
           public Dictionary<string, List<QuestionRating>> questionRatings = new Dictionary<string, List<QuestionRating>>();
           public DateTime lastSyncTime;
       }

       [System.Serializable]
       private class UserTopicsData
       {
           public string userId;
           public List<TopicSelectionPath> activeTopics = new List<TopicSelectionPath>();
           public List<TopicSelectionPath> inactiveTopics = new List<TopicSelectionPath>();
           public long lastUpdateTimestamp;
       }

    private class QuestionMetricsStorageFormat
    {
        public List<AttemptDataStorage> attempts { get; set; }
        public MetricsData metrics { get; set; }

        public class AttemptDataStorage
        {
            public string timestamp { get; set; }
            public int rating { get; set; }
            public bool wasCorrect { get; set; }
            public float responseTime { get; set; }
        }

        public class MetricsData
        {
            public float easeFactor { get; set; }
            public int interval { get; set; }
            public string nextReviewDate { get; set; }
            public float mastery { get; set; }
        }
    }

       public static LocalStorageManager Instance
       {
           get
           {
               if (instance == null)
               {
                   instance = FindFirstObjectByType<LocalStorageManager>();
                   if (instance == null)
                   {
                       GameObject go = new GameObject("LocalStorageManager");
                       instance = go.AddComponent<LocalStorageManager>();
                       DontDestroyOnLoad(go);
                   }
               }
               return instance;
           }
       }

       private void Awake()
       {
           if (instance != null && instance != this)
           {
               Destroy(gameObject);
               return;
           }

           instance = this;
           DontDestroyOnLoad(gameObject);
           InitializeDirectories();
       }

        public async Task SaveUserDataFromFirestore(string userId, DocumentSnapshot userDoc)
        {
        var userData = new UserData
        {
            userId = userId,
            activeStudySets = userDoc.GetValue<List<string>>("activeStudySets") ?? new List<string>(),
            inactiveStudySets = userDoc.GetValue<List<string>>("inactiveStudySets") ?? new List<string>(),
            lastLogin = DateTime.UtcNow,
            profile = new ProfileData
            {
                dailyGoal = userDoc.GetValue<int>("profile.dailyGoal"),
                displayName = userDoc.GetValue<string>("profile.displayName"),
                email = userDoc.GetValue<string>("profile.email"),
                firstName = userDoc.GetValue<string>("profile.firstName"),
                lastName = userDoc.GetValue<string>("profile.lastName"),
                preferredStudyTime = userDoc.GetValue<string>("profile.preferredStudyTime")
            }
            // ... map other data
        };

        await SaveUserData(userData);
        }

    public async Task SaveUserData(UserData userData)
    {
        string filePath = Path.Combine(userDataPath, $"{userData.userId}.json");
        string json = JsonConvert.SerializeObject(userData, Formatting.Indented);
        await File.WriteAllTextAsync(filePath, json);
        Debug.Log($"Saved user data to {filePath}");
    }

        public async Task SaveOptimizedOrder(string studySetId, List<string> questionOrder)
    {
        try
        {
            string orderFilePath = Path.Combine(Application.persistentDataPath, "StudySets", STUDY_ORDER_FILE);
            StudySetOrderData orderData;

            // Load existing order data or create new
            if (File.Exists(orderFilePath))
            {
                string json = await File.ReadAllTextAsync(orderFilePath);
                orderData = JsonConvert.DeserializeObject<StudySetOrderData>(json);
            }
            else
            {
                orderData = new StudySetOrderData();
            }

            // Update the order for this study set
            orderData.studySetOrders[studySetId] = questionOrder;
            orderData.lastUpdated = DateTimeOffset.UtcNow.ToUnixTimeSeconds();

            // Save back to file
            string updatedJson = JsonConvert.SerializeObject(orderData, Formatting.Indented);
            await File.WriteAllTextAsync(orderFilePath, updatedJson);
            
            Debug.Log($"Saved optimized order for study set {studySetId} with {questionOrder.Count} questions");
        }
        catch (Exception e)
        {
            Debug.LogError($"Error saving optimized order: {e.Message}");
        }
    }
public async Task SaveUserAnalytics(string userId, UserAnalytics analytics)
{
    try
    {
        string filePath = Path.Combine(analyticsDirectory, $"{userId}_analytics.json");
        string json = JsonConvert.SerializeObject(analytics, Formatting.Indented);
        await File.WriteAllTextAsync(filePath, json);
        Debug.Log($"Saved analytics for user {userId}");
    }
    catch (Exception e)
    {
        Debug.LogError($"Error saving user analytics: {e.Message}");
    }
}

public async Task<UserAnalytics> GetUserAnalytics(string userId)
{
    try
    {
        string filePath = Path.Combine(analyticsDirectory, $"{userId}_analytics.json");
        if (!File.Exists(filePath))
        {
            Debug.Log($"No analytics found for user {userId}");
            return null;
        }

        string json = await File.ReadAllTextAsync(filePath);
        return JsonConvert.DeserializeObject<UserAnalytics>(json);
    }
    catch (Exception e)
    {
        Debug.LogError($"Error loading user analytics: {e.Message}");
        return null;
    }
}
    public async Task<List<string>> GetOptimizedOrder(string studySetId)
    {
        try
        {
            string orderFilePath = Path.Combine(Application.persistentDataPath, "StudySets", STUDY_ORDER_FILE);
            
            if (!File.Exists(orderFilePath))
            {
                Debug.Log($"No optimized order file exists yet");
                return null;
            }

            string json = await File.ReadAllTextAsync(orderFilePath);
            var orderData = JsonConvert.DeserializeObject<StudySetOrderData>(json);

            if (orderData.studySetOrders.TryGetValue(studySetId, out var questionOrder))
            {
                Debug.Log($"Found optimized order for study set {studySetId} with {questionOrder.Count} questions");
                return questionOrder;
            }
            
            Debug.Log($"No optimized order found for study set {studySetId}");
            return null;
        }
        catch (Exception e)
        {
            Debug.LogError($"Error loading optimized order: {e.Message}");
            return null;
        }
    }

public async Task SaveStudySet(string setId, StudySetData studySetData)
{
    try
    {
        string studySetsDir = Path.Combine(Application.persistentDataPath, "StudySets");
        Directory.CreateDirectory(studySetsDir);
        
        string setPath = Path.Combine(studySetsDir, $"{setId}.json");
        string json = JsonConvert.SerializeObject(studySetData, Formatting.Indented);
        await File.WriteAllTextAsync(setPath, json);
        
        Debug.Log($"Saved study set {setId} with title: {studySetData.title}");
    }
    catch (Exception e)
    {
        Debug.LogError($"Error saving study set: {e.Message}");
    }
}
public async Task SaveStudySetQuestions(string setId, List<QuestionDataStorage> questions)
{
    try
    {
        string studySetsDir = Path.Combine(Application.persistentDataPath, "StudySets");
        Directory.CreateDirectory(studySetsDir);
        
        string setPath = Path.Combine(studySetsDir, $"{setId}.json");
        var data = new 
        {
            setId = setId,
            questions = questions.Select(q => 
            {
                q.path = $"study_sets/{setId}";  // Ensure path is set correctly
                return q;
            }).ToList(),
            lastUpdated = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
        };

        string json = JsonConvert.SerializeObject(data, Formatting.Indented);
        await File.WriteAllTextAsync(setPath, json);
        
        Debug.Log($"Saved {questions.Count} questions for study set {setId}");
    }
    catch (Exception e)
    {
        Debug.LogError($"Error saving study set questions: {e.Message}");
    }
}

    public async Task<UserData> LoadUserData(string userId)
    {
        string filePath = Path.Combine(userDataPath, $"{userId}.json");
        if (!File.Exists(filePath))
        {
            Debug.LogWarning($"No local data found for user {userId}");
            return null;
        }

        string json = await File.ReadAllTextAsync(filePath);
        return JsonConvert.DeserializeObject<UserData>(json);
    }

private void InitializeDirectories()
{
    // Keep existing directories for other functionality
    questionsDirectory = Path.Combine(Application.persistentDataPath, "Questions");
    topicsDirectory = Path.Combine(Application.persistentDataPath, "Topics");
    analyticsDirectory = Path.Combine(Application.persistentDataPath, "Analytics");
    userDataPath = Path.Combine(Application.persistentDataPath, USER_DATA_FOLDER);

    // New directory structure mirroring Firestore
    string usersDirectory = Path.Combine(Application.persistentDataPath, "users");
    
    Directory.CreateDirectory(questionsDirectory);
    Directory.CreateDirectory(topicsDirectory);
    Directory.CreateDirectory(analyticsDirectory);
    Directory.CreateDirectory(userDataPath);
    Directory.CreateDirectory(usersDirectory);

    Debug.Log($"Local storage initialized at: {Application.persistentDataPath}");
}

public async Task UpdateQuestionMetrics(string userId, string studySetId, QuestionMetrics metrics)
{
    Debug.Log($"=== UPDATING QUESTION METRICS ===");
    Debug.Log($"User ID: {userId}");
    Debug.Log($"StudySet ID: {studySetId}");
    Debug.Log($"Question ID: {metrics?.questionId ?? "null"}");

    try
    {
        // Create the directory structure
        string userDir = Path.Combine(Application.persistentDataPath, "users", userId);
        string progressDir = Path.Combine(userDir, "progress");
        string studySetDir = Path.Combine(progressDir, studySetId);
        string questionsDir = Path.Combine(studySetDir, "questions");
        
        Directory.CreateDirectory(questionsDir);

        // Format data to match Firestore structure
        var metricsData = new
        {
            attempts = metrics.attempts.Select(a => new
            {
                timestamp = a.timestamp.ToString("o"),
                rating = a.rating,
                wasCorrect = a.wasCorrect,
                responseTime = a.responseTime
            }).ToList(),
            metrics = new
            {
                easeFactor = metrics.easeFactor,
                interval = metrics.interval,
                nextReviewDate = metrics.nextReviewDate.ToString("o"),
                mastery = metrics.mastery
            }
        };

        // Save to file
        string questionPath = Path.Combine(questionsDir, $"{metrics.questionId}.json");
        string json = JsonConvert.SerializeObject(metricsData, Formatting.Indented);
        await File.WriteAllTextAsync(questionPath, json);

        Debug.Log($"Updated metrics for question {metrics.questionId}");
        Debug.Log($"Total attempts recorded: {metrics.attempts.Count}");
        Debug.Log($"Next review date: {metrics.nextReviewDate}");
        Debug.Log($"Saved to: {questionPath}");
        Debug.Log("=== END UPDATING QUESTION METRICS ===");
    }
    catch (Exception e)
    {
        Debug.LogError($"Error updating question metrics: {e.Message}\nStack trace: {e.StackTrace}");
        throw;
    }
}

public async Task<QuestionMetrics> GetQuestionMetrics(string userId, string studySetId, string questionId)
{
    try
    {
        string path = Path.Combine(Application.persistentDataPath, "users", userId, "progress", 
            studySetId, "questions", $"{questionId}.json");

        if (!File.Exists(path))
        {
            Debug.Log($"No metrics found for question {questionId}");
            return SpacedRepetitionManager.Instance.InitializeQuestionMetrics(questionId);
        }

        string json = await File.ReadAllTextAsync(path);
        var data = JsonConvert.DeserializeObject<QuestionMetricsStorageFormat>(json);
        
        var metrics = new QuestionMetrics
        {
            questionId = questionId,
            attempts = data.attempts.Select(a => new AttemptData
            {
                timestamp = DateTime.Parse(a.timestamp),
                rating = a.rating,
                wasCorrect = a.wasCorrect,
                responseTime = a.responseTime
            }).ToList(),
            easeFactor = data.metrics.easeFactor,
            interval = data.metrics.interval,
            nextReviewDate = DateTime.Parse(data.metrics.nextReviewDate),
            mastery = data.metrics.mastery
        };

        return metrics;
    }
    catch (Exception e)
    {
        Debug.LogError($"Error loading question metrics: {e.Message}");
        return SpacedRepetitionManager.Instance.InitializeQuestionMetrics(questionId);
    }
}

public async Task<StudySetData> LoadStudySet(string setId, bool useOptimizedOrder = true)
{
    try
    {
        string studySetsDir = Path.Combine(Application.persistentDataPath, "StudySets");
        string setPath = Path.Combine(studySetsDir, $"{setId}.json");
        
        if (!File.Exists(setPath))
        {
            Debug.Log($"No local data found for study set {setId}");
            return null;
        }

        string json = await File.ReadAllTextAsync(setPath);
        var data = JsonConvert.DeserializeObject<StudySetData>(json);
        
        // Initialize empty collections if null
        data.questions ??= new List<QuestionDataStorage>();

        // Rest of optimization logic...

        Debug.Log($"Loaded study set {setId} with title: {data?.title}");
        return data;
    }
    catch (Exception e)
    {
        Debug.LogError($"Error loading study set {setId}: {e.Message}");
        return null;
    }
}

public async Task UpdateUserStudySets(string userId, string setId, bool isActive)
{
    Debug.Log($"UpdateUserStudySets - User: {userId}, Set: {setId}, IsActive: {isActive}");
    var userData = await LoadUserData(userId);
    
    if (userData == null) {
        Debug.LogError("No user data found!");
        return;
    }

    Debug.Log($"Before update - Active sets: {string.Join(", ", userData.activeStudySets)}");
    Debug.Log($"Before update - Inactive sets: {string.Join(", ", userData.inactiveStudySets)}");

    if (isActive)
    {
        userData.inactiveStudySets.Remove(setId);
        if (!userData.activeStudySets.Contains(setId))
        {
            userData.activeStudySets.Add(setId);
        }
    }
    else
    {
        userData.activeStudySets.Remove(setId);
        if (!userData.inactiveStudySets.Contains(setId))
        {
            userData.inactiveStudySets.Add(setId);
        }
    }

    Debug.Log($"After update - Active sets: {string.Join(", ", userData.activeStudySets)}");
    Debug.Log($"After update - Inactive sets: {string.Join(", ", userData.inactiveStudySets)}");

    await SaveUserData(userData);
    Debug.Log("User data saved");
}

public async Task SyncUserQuestionMetrics(string userId, string studySetId, Dictionary<string, QuestionMetrics> metrics)
{
    Debug.Log($"Starting sync of user metrics to Firebase. UserId: {userId}, StudySetId: {studySetId}, Metrics count: {metrics.Count}");
    
    try
    {
        var db = FirebaseFirestore.DefaultInstance;
        var batch = db.StartBatch();
        int batchCount = 0;

        foreach (var kvp in metrics)
        {
            var questionRef = db.Collection("users")
                .Document(userId)
                .Collection("progress")
                .Document(studySetId)
                .Collection("questions")
                .Document(kvp.Key);

            var metricsData = new Dictionary<string, object>
            {
                { "attempts", kvp.Value.attempts.Select(a => new Dictionary<string, object>
                    {
                        { "timestamp", a.timestamp.ToString("o") },
                        { "rating", a.rating },
                        { "wasCorrect", a.wasCorrect },
                        { "responseTime", a.responseTime }
                    }).ToList()
                },
                { "metrics", new Dictionary<string, object>
                    {
                        { "easeFactor", kvp.Value.easeFactor },
                        { "interval", kvp.Value.interval },
                        { "nextReviewDate", kvp.Value.nextReviewDate.ToString("o") },
                        { "mastery", kvp.Value.mastery }
                    }
                }
            };

            batch.Set(questionRef, metricsData, SetOptions.MergeAll);
            batchCount++;

            if (batchCount >= 500)
            {
                await batch.CommitAsync();
                batch = db.StartBatch();
                batchCount = 0;
            }

            Debug.Log($"Added metrics for question {kvp.Key} to batch");
        }

        if (batchCount > 0)
        {
            await batch.CommitAsync();
        }

        Debug.Log("Successfully synced all metrics to Firebase");
    }
    catch (Exception e)
    {
        Debug.LogError($"Error syncing metrics to Firebase: {e.Message}\nStack trace: {e.StackTrace}");
        throw;
    }
}

// private void InitializeDirectories()
// {
//     questionsDirectory = Path.Combine(Application.persistentDataPath, "Questions");
//     topicsDirectory = Path.Combine(Application.persistentDataPath, "Topics");
//     analyticsDirectory = Path.Combine(Application.persistentDataPath, "Analytics");
//     userDataPath = Path.Combine(Application.persistentDataPath, USER_DATA_FOLDER);

//     Directory.CreateDirectory(questionsDirectory);
//     Directory.CreateDirectory(topicsDirectory);
//     Directory.CreateDirectory(analyticsDirectory);
//     Directory.CreateDirectory(userDataPath);

//     Debug.Log($"Local storage initialized at: {Application.persistentDataPath}");
// }

       public async Task InitializeUserTopics(string userId)
       {
           var userData = new UserTopicsData
           {
               userId = userId,
               lastUpdateTimestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
           };
           await SaveUserTopicsData(userData);
       }

        public async Task SyncTopicsWithDatabase(string userId, List<string> activeTopics, 
            List<string> inactiveTopics, long remoteTimestamp)
        {
            var localData = LoadUserTopicsData();
            
            if (localData == null || remoteTimestamp > localData.lastUpdateTimestamp)
            {
                var activeTopicPaths = activeTopics.Select(id => new TopicSelectionPath 
                { 
                    categoryId = id,
                    subtopicId = id  // Using ID as subtopic ID for now
                }).ToList();

                var inactiveTopicPaths = inactiveTopics.Select(id => new TopicSelectionPath
                {
                    categoryId = id,
                    subtopicId = id  // Using ID as subtopic ID for now
                }).ToList();

                var newData = new UserTopicsData
                {
                    userId = userId,
                    activeTopics = activeTopicPaths,
                    inactiveTopics = inactiveTopicPaths,
                    lastUpdateTimestamp = remoteTimestamp
                };
                await SaveUserTopicsData(newData);
            }
            else if (localData.lastUpdateTimestamp > remoteTimestamp)
            {
                await UpdateFirestoreTopics(localData);
            }
        }

public async Task UpdateFirestoreWithPendingChanges(string userId, List<PendingSetChange> pendingChanges)
{
    try
    {
        if (string.IsNullOrEmpty(userId)) return;

        // First get current user data to ensure we have latest state
        var userData = await LoadUserData(userId);
        if (userData == null) return;

        // Apply all pending changes to our user data first
        foreach (var change in pendingChanges)
        {
            if (change.IsActivating)
            {
                if (!userData.activeStudySets.Contains(change.SetId))
                {
                    userData.activeStudySets.Add(change.SetId);
                }
                userData.inactiveStudySets.Remove(change.SetId);
            }
            else
            {
                if (!userData.inactiveStudySets.Contains(change.SetId))
                {
                    userData.inactiveStudySets.Add(change.SetId);
                }
                userData.activeStudySets.Remove(change.SetId);
            }
        }

        // Update Firestore in a batch
        var db = FirebaseFirestore.DefaultInstance;
        var userDoc = db.Collection("users").Document(userId);

        var updateData = new Dictionary<string, object>
        {
            { "activeStudySets", userData.activeStudySets },
            { "inactiveStudySets", userData.inactiveStudySets },
            { "updatedAt", Timestamp.GetCurrentTimestamp() }
        };

        await userDoc.UpdateAsync(updateData);
        
        // Save updated state locally
        await SaveUserData(userData);
        
        Debug.Log($"Successfully synced {pendingChanges.Count} changes with Firestore");
    }
    catch (Exception ex)
    {
        Debug.LogError($"Error syncing pending changes with Firestore: {ex.Message}");
        throw;
    }
}

        private async Task UpdateFirestoreTopics(UserTopicsData localData)
        {
            try
            {
                var db = FirebaseFirestore.DefaultInstance;
                var userDoc = db.Collection("users").Document(localData.userId);

                var activeIds = localData.activeTopics.Select(t => t.categoryId).ToList();
                var inactiveIds = localData.inactiveTopics.Select(t => t.categoryId).ToList();

                var updateData = new Dictionary<string, object>
                {
                    { "activeStudySets", activeIds },
                    { "inactiveStudySets", inactiveIds },
                    { "updatedAt", localData.lastUpdateTimestamp }
                };

                await userDoc.UpdateAsync(updateData);
                Debug.Log("Successfully updated Firestore with local topics");
            }
            catch (Exception ex)
            {
                Debug.LogError($"Error updating Firestore topics: {ex.Message}");
            }
        }

       private UserTopicsData LoadUserTopicsData()
       {
           string filePath = Path.Combine(topicsDirectory, USER_TOPICS_FILE);
           if (!File.Exists(filePath)) return null;

           try
           {
               string json = File.ReadAllText(filePath);
               return JsonConvert.DeserializeObject<UserTopicsData>(json);
           }
           catch (Exception ex)
           {
               Debug.LogError($"Error loading user topics: {ex.Message}");
               return null;
           }
       }
          

       private async Task SaveUserTopicsData(UserTopicsData data)
       {
           string filePath = Path.Combine(topicsDirectory, USER_TOPICS_FILE);
           try
           {
               string json = JsonConvert.SerializeObject(data, Formatting.Indented);
               File.WriteAllText(filePath, json);
               await UpdateFirestoreTopics(data);
           }
           catch (Exception ex)
           {
               Debug.LogError($"Error saving user topics: {ex.Message}");
           }
       }

       public async Task UpdateTopicStatus(TopicSelectionPath topic, bool isActive, long timestamp)
       {
           var userData = LoadUserTopicsData();
           if (userData == null) return;

           if (isActive)
           {
               userData.activeTopics.Add(topic);
               userData.inactiveTopics.RemoveAll(t => t.subtopicId == topic.subtopicId);
           }
           else
           {
               userData.inactiveTopics.Add(topic);
               userData.activeTopics.RemoveAll(t => t.subtopicId == topic.subtopicId);
           }

           userData.lastUpdateTimestamp = timestamp;
           await SaveUserTopicsData(userData);
       }

       public bool HasUserTopics()
       {
           var userData = LoadUserTopicsData();
           return userData != null && (userData.activeTopics.Count > 0 || userData.inactiveTopics.Count > 0);
       }

       public (List<TopicSelectionPath> active, List<TopicSelectionPath> inactive) GetAllTopics()
       {
           var userData = LoadUserTopicsData();
           if (userData == null)
           {
               return (new List<TopicSelectionPath>(), new List<TopicSelectionPath>());
           }
           return (userData.activeTopics, userData.inactiveTopics);
       }

    //    public async Task SyncQuestionAnalyticsWithFirestore(string questionId, List<QuestionRating> analyticsData)
    //    {
    //        if (analyticsData == null || analyticsData.Count == 0)
    //        {
    //            Debug.LogWarning($"No analytics data found for question {questionId}. Skipping sync.");
    //            return;
    //        }

    //        try
    //        {
    //            string questionFilePath = Path.Combine(Application.persistentDataPath, "Questions", $"{questionId}.json");
    //            if (!File.Exists(questionFilePath))
    //            {
    //                Debug.LogError($"Question file not found for ID {questionId}. Path: {questionFilePath}");
    //                return;
    //            }

    //            string questionFileContent = File.ReadAllText(questionFilePath);
    //            var questionData = JsonUtility.FromJson<QuestionDataStorage>(questionFileContent);
    //            if (string.IsNullOrEmpty(questionData.path))
    //            {
    //                Debug.LogError($"No Firestore path found in question file for ID {questionId}.");
    //                return;
    //            }

    //            var questionRef = FirebaseFirestore.DefaultInstance
    //                .Document($"{questionData.path}/questions/{questionId}");

    //            Debug.Log($"Firestore path being accessed: {questionData.path}/questions/{questionId}");

    //            var updateData = new Dictionary<string, object>
    //            {
    //                { "ratingHistory", analyticsData.Select(rating => new 
    //                    {
    //                        rating.rating,
    //                        rating.timestamp,
    //                        rating.isCorrect
    //                    }).ToList() },
    //                { "lastUpdated", Timestamp.GetCurrentTimestamp() }
    //            };

    //            await questionRef.SetAsync(updateData, SetOptions.MergeAll);

    //            Debug.Log($"Analytics for question {questionId} synced successfully.");
    //        }
    //        catch (Exception ex)
    //        {
    //            Debug.LogError($"Error syncing analytics for question {questionId}: {ex.Message}");
    //        }
    //    }

public async Task SyncQuestionsWithFirebase()
{
    try
    {
        var userData = await LoadUserData(FirebaseAuth.DefaultInstance.CurrentUser?.UserId);
        if (userData?.activeStudySets == null) return;

        foreach (var setId in userData.activeStudySets)
        {
            var questionsSnapshot = await FirebaseFirestore.DefaultInstance
                .Collection("study_sets")
                .Document(setId)
                .Collection("questions")
                .GetSnapshotAsync();

            var questions = new List<QuestionDataStorage>();
            foreach (var doc in questionsSnapshot.Documents)
            {
                questions.Add(new QuestionDataStorage
                {
                    id = doc.Id,
                    questionText = doc.GetValue<string>("questionText"),
                    correctAnswer = doc.GetValue<string>("correctAnswer"),
                    explanation = doc.GetValue<string>("explanation"),
                    difficulty = doc.GetValue<int>("difficulty"),
                    uiDisplayMode = doc.GetValue<string>("uiDisplayMode"),
                    path = $"study_sets/{setId}",  // Set the study set path
                    options = doc.GetValue<List<string>>("options"),
                    tags = doc.GetValue<List<string>>("tags"),
                    analytics = new Dictionary<string, object>(),
                    srMetadata = new Dictionary<string, object>()
                });
            }

            await SaveStudySetQuestions(setId, questions);
            Debug.Log($"Synced {questions.Count} questions for study set {setId}");
        }
    }
    catch (Exception e)
    {
        Debug.LogError($"Error syncing questions: {e.Message}");
    }
}

       private List<QuestionRating> LoadQuestionRatings(string questionId)
       {
           string ratingPath = Path.Combine(analyticsDirectory, $"{questionId}_ratings.json");
           if (File.Exists(ratingPath))
           {
               try
               {
                   string json = File.ReadAllText(ratingPath);
                   return JsonConvert.DeserializeObject<List<QuestionRating>>(json);
               }
               catch (Exception e)
               {
                   Debug.LogError($"Error loading ratings for question {questionId}: {e.Message}");
               }
           }
           return new List<QuestionRating>();
       }

       public void SaveQuestionRatings(string questionId, List<QuestionRating> ratings)
       {
           string ratingPath = Path.Combine(analyticsDirectory, $"{questionId}_ratings.json");
           try
           {
               string json = JsonConvert.SerializeObject(ratings, Formatting.Indented);
               File.WriteAllText(ratingPath, json);
               Debug.Log($"Saved ratings for question {questionId}");
           }
           catch (Exception e)
           {
               Debug.LogError($"Error saving ratings for question {questionId}: {e.Message}");
           }
       }

       public void SaveQuestion(QuestionDataStorage question, string subtopicPath)
       {
           try
           {
               string filePath = Path.Combine(questionsDirectory, $"{question.id}.json");

               if (question.analytics == null)
               {
                   question.analytics = new Dictionary<string, object>();
               }

               var existingRatings = LoadQuestionRatings(question.id);
               if (existingRatings != null && existingRatings.Count > 0)
               {
                   question.analytics["ratingHistory"] = JsonConvert.SerializeObject(existingRatings);
               }

               var serializableData = new SerializableQuestionData
               {
                   id = question.id,
                   questionText = question.questionText,
                   correctAnswer = question.correctAnswer,
                   explanation = question.explanation,
                   difficulty = question.difficulty,
                   uiDisplayMode = question.uiDisplayMode,
                   path = question.path,
                   optionsJson = JsonUtility.ToJson(new SerializableList<string> { items = question.options }),
                   tagsJson = JsonUtility.ToJson(new SerializableList<string> { items = question.tags }),
                   analyticsJson = SerializableDictionary.Serialize(question.analytics),
                   srMetadataJson = SerializableDictionary.Serialize(question.srMetadata),
                   subtopicPath = subtopicPath
               };

               string json = JsonUtility.ToJson(serializableData, true);
               File.WriteAllText(filePath, json);

               Debug.Log($"Saved question to: {filePath}");
           }
           catch (Exception e)
           {
               Debug.LogError($"Error saving question {question.id}: {e.Message}");
           }
       }

    //    public async Task SyncRatingsWithFirebase()
    //    {
    //        try
    //        {
    //            var ratingFiles = Directory.GetFiles(analyticsDirectory, "*_ratings.json");
    //            var batch = FirebaseFirestore.DefaultInstance.StartBatch();
    //            int batchCount = 0;

    //            foreach (var file in ratingFiles)
    //            {
    //                string questionId = Path.GetFileNameWithoutExtension(file).Replace("_ratings", "");
    //                string json = File.ReadAllText(file);
    //                var ratings = JsonConvert.DeserializeObject<List<QuestionRating>>(json);

    //                if (ratings != null && ratings.Count > 0)
    //                {
    //                    var questionRef = FirebaseFirestore.DefaultInstance
    //                        .Collection("questions")
    //                        .Document(questionId);

    //                    batch.Update(questionRef, new Dictionary<string, object>
    //                    {
    //                        { "ratingHistory", ratings },
    //                        { "lastSync", Timestamp.GetCurrentTimestamp() }
    //                    });

    //                    batchCount++;

    //                    if (batchCount >= 500)
    //                    {
    //                        await batch.CommitAsync();
    //                        batch = FirebaseFirestore.DefaultInstance.StartBatch();
    //                        batchCount = 0;
    //                    }
    //                }
    //            }

    //            if (batchCount > 0)
    //            {
    //                await batch.CommitAsync();
    //            }

    //            Debug.Log("Successfully synced ratings with Firebase");
    //        }
    //        catch (Exception e)
    //        {
    //            Debug.LogError($"Error syncing ratings with Firebase: {e.Message}");
    //        }
    //    }

private void ClearQuestionsDirectory()
       {
           if (Directory.Exists(questionsDirectory))
           {
               Directory.Delete(questionsDirectory, true);
               Directory.CreateDirectory(questionsDirectory);
               Debug.Log("Cleared questions directory before syncing.");
           }
       }

       public List<QuestionDataStorage> GetQuestionsForSubtopic(string subtopicPath)
       {
           var questions = new List<QuestionDataStorage>();

           try
           {
               var files = Directory.GetFiles(questionsDirectory, "*.json");

               foreach (var file in files)
               {
                   string json = File.ReadAllText(file);
                   var serializableData = JsonUtility.FromJson<SerializableQuestionData>(json);

                   if (serializableData.subtopicPath != subtopicPath) continue;

                   var question = DeserializeQuestion(serializableData);
                   
                   var ratings = LoadQuestionRatings(question.id);
                   if (ratings != null && ratings.Count > 0)
                   {
                       question.analytics["ratingHistory"] = JsonConvert.SerializeObject(ratings);
                   }

                   questions.Add(question);
               }
           }
           catch (Exception e)
           {
               Debug.LogError($"Error loading questions: {e.Message}");
           }

           return questions;
       }

       public void SaveActiveLevelQuestions(List<QuestionDataStorage> questions)
       {
           try
           {
               string filePath = Path.Combine(Application.persistentDataPath, ACTIVE_LEVEL_FILE);

               var serializableQuestions = questions.Select(q => {
                   if (!q.analytics.ContainsKey("ratingHistory"))
                   {
                       var ratings = LoadQuestionRatings(q.id);
                       if (ratings != null && ratings.Count > 0)
                       {
                           q.analytics["ratingHistory"] = JsonConvert.SerializeObject(ratings);
                       }
                   }

                   return new SerializableQuestionData
                   {
                       id = q.id,
                       questionText = q.questionText,
                       correctAnswer = q.correctAnswer,
                       explanation = q.explanation,
                       difficulty = q.difficulty,
                       uiDisplayMode = q.uiDisplayMode,
                       path = q.path,
                       optionsJson = JsonUtility.ToJson(new SerializableList<string> { items = q.options }),
                       tagsJson = JsonUtility.ToJson(new SerializableList<string> { items = q.tags }),
                       analyticsJson = SerializableDictionary.Serialize(q.analytics),
                       srMetadataJson = SerializableDictionary.Serialize(q.srMetadata)
                   };
               }).ToList();

               string json = JsonUtility.ToJson(new SerializableList<SerializableQuestionData>
               {
                   items = serializableQuestions
               }, true);

               File.WriteAllText(filePath, json);
               Debug.Log($"Saved {questions.Count} questions for active level");
           }
           catch (Exception e)
           {
               Debug.LogError($"Error saving active level questions: {e.Message}");
           }
       }

       public List<QuestionDataStorage> GetActiveLevelQuestions()
       {
           try
           {
               string filePath = Path.Combine(Application.persistentDataPath, ACTIVE_LEVEL_FILE);

               if (!File.Exists(filePath))
               {
                   Debug.LogWarning("No active level questions found");
                   return new List<QuestionDataStorage>();
               }

               string json = File.ReadAllText(filePath);
               var serializableList = JsonUtility.FromJson<SerializableList<SerializableQuestionData>>(json);

               var questions = serializableList.items.Select(sq => {
                   var question = DeserializeQuestion(sq);
                   
                   var ratings = LoadQuestionRatings(question.id);
                   if (ratings != null && ratings.Count > 0)
                   {
                       question.analytics["ratingHistory"] = JsonConvert.SerializeObject(ratings);
                   }

                   return question;
               }).ToList();

               return questions;
           }
           catch (Exception e)
           {
               Debug.LogError($"Error loading active level questions: {e.Message}");
               return new List<QuestionDataStorage>();
           }
       }

       private QuestionDataStorage DeserializeQuestion(SerializableQuestionData sq)
       {
           return new QuestionDataStorage
           {
               id = sq.id,
               questionText = sq.questionText,
               correctAnswer = sq.correctAnswer,
               explanation = sq.explanation,
               difficulty = sq.difficulty,
               uiDisplayMode = sq.uiDisplayMode,
               path = sq.path,
               options = JsonUtility.FromJson<SerializableList<string>>(sq.optionsJson)?.items ?? new List<string>(),
               tags = JsonUtility.FromJson<SerializableList<string>>(sq.tagsJson)?.items ?? new List<string>(),
               analytics = SerializableDictionary.Deserialize(sq.analyticsJson),
               srMetadata = SerializableDictionary.Deserialize(sq.srMetadataJson)
           };
       }

       public void ClearAllData()
       {
           try
           {
               if (Directory.Exists(questionsDirectory))
               {
                   Directory.Delete(questionsDirectory, true);
                   Directory.CreateDirectory(questionsDirectory);
               }

               if (Directory.Exists(analyticsDirectory))
               {
                   Directory.Delete(analyticsDirectory, true);
                   Directory.CreateDirectory(analyticsDirectory);
               }

               var filesToDelete = new[] { TOPICS_FILE, LEVEL_CONFIG_FILE, ACTIVE_LEVEL_FILE, RATING_HISTORY_FILE };
               foreach (var file in filesToDelete)
               {
                   string filePath = Path.Combine(topicsDirectory, file);
                   if (File.Exists(filePath))
                   {
                       File.Delete(filePath);
                   }
               }

               Debug.Log("Cleared all local data");
           }
           catch (Exception e)
           {
               Debug.LogError($"Error clearing data: {e.Message}");
           }
       }

        // private void InitializeDirectories()
        // {
        //     // Keep existing directories for other functionality
        //     questionsDirectory = Path.Combine(Application.persistentDataPath, "Questions");
        //     topicsDirectory = Path.Combine(Application.persistentDataPath, "Topics");
        //     analyticsDirectory = Path.Combine(Application.persistentDataPath, "Analytics");
        //     userDataPath = Path.Combine(Application.persistentDataPath, USER_DATA_FOLDER);

        //     // New directory structure mirroring Firestore
        //     string usersDirectory = Path.Combine(Application.persistentDataPath, "users");
            
        //     Directory.CreateDirectory(questionsDirectory);
        //     Directory.CreateDirectory(topicsDirectory);
        //     Directory.CreateDirectory(analyticsDirectory);
        //     Directory.CreateDirectory(userDataPath);
        //     Directory.CreateDirectory(usersDirectory);

        //     Debug.Log($"Local storage initialized at: {Application.persistentDataPath}");
        // }
       public void SaveLevelConfig(bool useMultiple, int questionsPerLevel)
       {
           try
           {
               string filePath = Path.Combine(topicsDirectory, LEVEL_CONFIG_FILE);
               var config = new LevelConfig
               {
                   useMultipleQuestionsPerLevel = useMultiple,
                   questionsPerLevel = questionsPerLevel
               };

               string json = JsonUtility.ToJson(config, true);
               File.WriteAllText(filePath, json);
           }
           catch (Exception e)
           {
               Debug.LogError($"Error saving level config: {e.Message}");
           }
       }

       public (bool useMultiple, int questionsPerLevel) GetLevelConfig()
       {
           try
           {
               string filePath = Path.Combine(topicsDirectory, LEVEL_CONFIG_FILE);

               if (!File.Exists(filePath))
               {
                   return (true, 5);
               }

               string json = File.ReadAllText(filePath);
               var config = JsonUtility.FromJson<LevelConfig>(json);
               return (config.useMultipleQuestionsPerLevel, config.questionsPerLevel);
           }
           catch (Exception e)
           {
               Debug.LogError($"Error loading level config: {e.Message}");
               return (true, 5);
           }
       }

       public void SaveTopicSelection(TopicSelectionPath topicPath)
       {
           try
           {
               string filePath = Path.Combine(topicsDirectory, TOPICS_FILE);

               var selections = GetSelectedTopics();
               if (!selections.Exists(s => s.subtopicId == topicPath.subtopicId))
               {
                   selections.Add(topicPath);
               }

               string json = JsonUtility.ToJson(new SerializableList<TopicSelectionPath> { items = selections }, true);
               File.WriteAllText(filePath, json);

               Debug.Log($"Saved topic selection: {topicPath.GetFullPath()}");
           }
           catch (Exception e)
           {
               Debug.LogError($"Error saving topic selection: {e.Message}");
           }
       }

    //    public async Task SyncAnalyticsWithFirestore()
    //    {
    //        try
    //        {
    //            var answeredQuestions = GetActiveLevelQuestions();
    //            var batch = FirebaseFirestore.DefaultInstance.StartBatch();
    //            int batchCount = 0;

    //            foreach (var question in answeredQuestions)
    //            {
    //                var questionRef = FirebaseFirestore.DefaultInstance
    //                    .Collection("questions")
    //                    .Document(question.id);

    //                var analyticsData = new Dictionary<string, object>
    //                {
    //                    { "ratingHistory", question.analytics["ratingHistory"] },
    //                    { "lastSync", Timestamp.GetCurrentTimestamp() }
    //                };

    //                batch.Update(questionRef, analyticsData);
    //                batchCount++;

    //                if (batchCount >= 500)
    //                {
    //                    await batch.CommitAsync();
    //                    batch = FirebaseFirestore.DefaultInstance.StartBatch();
    //                    batchCount = 0;
    //                }
    //            }

    //            if (batchCount > 0)
    //            {
    //                await batch.CommitAsync();
    //            }

    //            Debug.Log("Successfully synced analytics with Firestore");
    //        }
    //        catch (Exception e)
    //        {
    //            Debug.LogError($"Error syncing analytics with Firestore: {e.Message}");
    //        }
    //    }

       public List<TopicSelectionPath> GetSelectedTopics()
       {
           try
           {
               string filePath = Path.Combine(topicsDirectory, TOPICS_FILE);

               if (!File.Exists(filePath))
               {
                   return new List<TopicSelectionPath>();
               }

               string json = File.ReadAllText(filePath);
               var serializable = JsonUtility.FromJson<SerializableList<TopicSelectionPath>>(json);
               return serializable?.items ?? new List<TopicSelectionPath>();
           }
           catch (Exception e)
           {
               Debug.LogError($"Error loading topic selections: {e.Message}");
               return new List<TopicSelectionPath>();
           }
       }
       
   }
}
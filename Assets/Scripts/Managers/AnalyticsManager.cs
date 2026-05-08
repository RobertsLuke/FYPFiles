using UnityEngine;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Firebase.Firestore;
using Firebase.Auth;
using System.Linq;
using YVTC.Data;
using Newtonsoft.Json;
using System.IO;

namespace YVTC.Managers
{
   [Serializable]
   public class UserAnalytics
   {
       public OverallStats overall = new OverallStats();
       public Dictionary<string, TopicAnalytics> topicStats = new Dictionary<string, TopicAnalytics>();
       public List<DailyStats> recentDays = new List<DailyStats>();
       public StudyBehavior behavior = new StudyBehavior();
       public DateTime lastLocalUpdate;
       public DateTime lastCloudSync;
   }

   [Serializable]
   public class OverallStats
   {
       public int totalSessions;
       public float totalStudyTime;
       public float averageMastery;
       public Dictionary<string, float> topicMasteryLevels = new Dictionary<string, float>();
       public SpacedRepStats spacedRepMetrics = new SpacedRepStats();
       public StreakData streaks = new StreakData();
   }

   [Serializable]
   public class SpacedRepStats
   {
       public float retentionRate;
       public Dictionary<int, float> intervalSuccessRates = new Dictionary<int, float>();
       public float averageEaseFactor;
       public int totalReviews;
   }

   [Serializable]
   public class StreakData
   {
       public int currentStreak;
       public int bestStreak;
       public DateTime lastStudyDate;
   }

   [Serializable]
   public class TopicAnalytics
   {
       public float masteryLevel;
       public int questionsAttempted;
       public float averageResponseTime;
       public float retentionRate;
       public DateTime lastStudied;
       public int correctAnswers;
       public int incorrectAnswers;
       public Dictionary<int, int> ratingDistribution = new Dictionary<int, int>();
   }

   [Serializable]
   public class StudyBehavior
   {
       public Dictionary<string, SessionStats> dailyPatterns = new Dictionary<string, SessionStats>();
       public Dictionary<int, SessionStats> hourlyPatterns = new Dictionary<int, SessionStats>();
       public float averageSessionLength;
       public float averageFocusDuration;
       public Dictionary<string, float> topicPreferences = new Dictionary<string, float>();
       public Dictionary<DateTime, float> studyHeatmap = new Dictionary<DateTime, float>();
   }

   [Serializable]
   public class SessionStats
   {
       public int questionsAttempted;
       public float averageAccuracy;
       public float timeSpent;
       public float masteryGained;
       public DateTime timestamp;
   }

   [Serializable]
   public class DailyStats
   {
       public DateTime date;
       public int questionsAttempted;
       public float studyTime;
       public List<string> topicsStudied = new List<string>();
       public float averageMastery;
       public int correctAnswers;
       public int totalAnswers;
       public Dictionary<int, int> ratings = new Dictionary<int, int>();
   }

   public class AnalyticsManager : MonoBehaviour
   {
       private static AnalyticsManager instance;
       private UserAnalytics currentAnalytics;
       private DateTime sessionStart;
       private const int SYNC_INTERVAL = 900; // 15 minutes
       private float syncTimer = 0;
       private string userId;
       private readonly string ANALYTICS_FILE = "user_analytics.json";
       private string analyticsPath;

       public static AnalyticsManager Instance
       {
           get
           {
               if (instance == null)
               {
                   instance = FindFirstObjectByType<AnalyticsManager>();
                   if (instance == null)
                   {
                       GameObject go = new GameObject("AnalyticsManager");
                       instance = go.AddComponent<AnalyticsManager>();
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
           analyticsPath = Path.Combine(Application.persistentDataPath, "Analytics");
           Directory.CreateDirectory(analyticsPath);
           InitializeAnalytics();
       }

       private void Update()
       {
           syncTimer += Time.deltaTime;
           if (syncTimer >= SYNC_INTERVAL)
           {
               SyncToCloud();
               syncTimer = 0;
           }
       }

private async void InitializeAnalytics()
{
    userId = FirebaseAuth.DefaultInstance?.CurrentUser?.UserId;
    if (string.IsNullOrEmpty(userId)) return;

    currentAnalytics = await LocalStorageManager.Instance.GetUserAnalytics(userId);
    if (currentAnalytics == null)
    {
        currentAnalytics = new UserAnalytics
        {
            lastLocalUpdate = DateTime.UtcNow,
            lastCloudSync = DateTime.UtcNow
        };
    }
    sessionStart = DateTime.UtcNow;
}

       public async Task RecordQuestionAttempt(QuestionDataStorage question, bool wasCorrect, float responseTime, int rating)
       {
           if (currentAnalytics == null) return;

           // Update topic stats
           foreach (var tag in question.tags)
           {
               if (!currentAnalytics.topicStats.ContainsKey(tag))
               {
                   currentAnalytics.topicStats[tag] = new TopicAnalytics();
               }

               var topicStat = currentAnalytics.topicStats[tag];
               topicStat.questionsAttempted++;
               topicStat.averageResponseTime = ((topicStat.averageResponseTime * (topicStat.questionsAttempted - 1)) + responseTime) / topicStat.questionsAttempted;
               topicStat.lastStudied = DateTime.UtcNow;

               if (wasCorrect)
                   topicStat.correctAnswers++;
               else
                   topicStat.incorrectAnswers++;

               // Update rating distribution
               if (!topicStat.ratingDistribution.ContainsKey(rating))
                   topicStat.ratingDistribution[rating] = 0;
               topicStat.ratingDistribution[rating]++;
               
               // Update mastery
               float masteryChange = wasCorrect ? 0.1f : -0.05f;
               topicStat.masteryLevel = Mathf.Clamp(topicStat.masteryLevel + masteryChange, 0f, 1f);
               
               // Update retention rate
               topicStat.retentionRate = (float)topicStat.correctAnswers / (topicStat.correctAnswers + topicStat.incorrectAnswers);
           }

           // Update daily stats
           var today = DateTime.UtcNow.Date;
           var dailyStats = currentAnalytics.recentDays.FirstOrDefault(d => d.date.Date == today);
           if (dailyStats == null)
           {
               dailyStats = new DailyStats { date = today };
               currentAnalytics.recentDays.Add(dailyStats);
               
               // Maintain only last 30 days
               if (currentAnalytics.recentDays.Count > 30)
               {
                   currentAnalytics.recentDays = currentAnalytics.recentDays
                       .OrderByDescending(d => d.date)
                       .Take(30)
                       .ToList();
               }
           }

           dailyStats.questionsAttempted++;
           if (wasCorrect) dailyStats.correctAnswers++;
           dailyStats.totalAnswers++;
           dailyStats.topicsStudied = dailyStats.topicsStudied.Union(question.tags).ToList();
           
           if (!dailyStats.ratings.ContainsKey(rating))
               dailyStats.ratings[rating] = 0;
           dailyStats.ratings[rating]++;

           // Update overall stats
           currentAnalytics.overall.totalSessions++;
           currentAnalytics.overall.spacedRepMetrics.totalReviews++;
           
           // Update mastery levels
           currentAnalytics.overall.topicMasteryLevels = currentAnalytics.topicStats
               .ToDictionary(kvp => kvp.Key, kvp => kvp.Value.masteryLevel);
           currentAnalytics.overall.averageMastery = currentAnalytics.overall.topicMasteryLevels.Values.Average();

           await SaveAnalytics();
           UpdateStudyHeatmap();
       }

       private void UpdateStudyHeatmap()
       {
           var today = DateTime.UtcNow.Date;
           if (!currentAnalytics.behavior.studyHeatmap.ContainsKey(today))
               currentAnalytics.behavior.studyHeatmap[today] = 0;
           
           currentAnalytics.behavior.studyHeatmap[today] += 1;

           // Keep only last 365 days
           var cutoffDate = today.AddDays(-365);
           currentAnalytics.behavior.studyHeatmap = currentAnalytics.behavior.studyHeatmap
               .Where(kvp => kvp.Key > cutoffDate)
               .ToDictionary(kvp => kvp.Key, kvp => kvp.Value);
       }

       public void UpdateStudyBehavior(string topicId, float sessionDuration)
       {
           if (currentAnalytics == null) return;

           var hour = DateTime.Now.Hour;
           var dayKey = DateTime.Now.DayOfWeek.ToString();

           // Update hourly patterns
           if (!currentAnalytics.behavior.hourlyPatterns.ContainsKey(hour))
           {
               currentAnalytics.behavior.hourlyPatterns[hour] = new SessionStats();
           }
           var hourStats = currentAnalytics.behavior.hourlyPatterns[hour];
           hourStats.timeSpent += sessionDuration;
           hourStats.timestamp = DateTime.UtcNow;

           // Update daily patterns
           if (!currentAnalytics.behavior.dailyPatterns.ContainsKey(dayKey))
           {
               currentAnalytics.behavior.dailyPatterns[dayKey] = new SessionStats();
           }
           var dayStats = currentAnalytics.behavior.dailyPatterns[dayKey];
           dayStats.timeSpent += sessionDuration;
           dayStats.timestamp = DateTime.UtcNow;

           // Update topic preferences
           if (!currentAnalytics.behavior.topicPreferences.ContainsKey(topicId))
           {
               currentAnalytics.behavior.topicPreferences[topicId] = 0;
           }
           currentAnalytics.behavior.topicPreferences[topicId] += sessionDuration;

           // Update session averages
           currentAnalytics.behavior.averageSessionLength = 
               ((currentAnalytics.behavior.averageSessionLength * (currentAnalytics.overall.totalSessions - 1)) + sessionDuration) 
               / currentAnalytics.overall.totalSessions;

           currentAnalytics.overall.totalStudyTime += sessionDuration;
       }

       public void UpdateStreak()
       {
           if (currentAnalytics == null) return;

           var today = DateTime.UtcNow.Date;
           var lastStudy = currentAnalytics.overall.streaks.lastStudyDate.Date;

           if (lastStudy == today) return;

           if (lastStudy.AddDays(1) == today)
           {
               currentAnalytics.overall.streaks.currentStreak++;
               if (currentAnalytics.overall.streaks.currentStreak > currentAnalytics.overall.streaks.bestStreak)
               {
                   currentAnalytics.overall.streaks.bestStreak = currentAnalytics.overall.streaks.currentStreak;
               }
           }
           else if (lastStudy.AddDays(1) < today)
           {
               currentAnalytics.overall.streaks.currentStreak = 1;
           }

           currentAnalytics.overall.streaks.lastStudyDate = today;
       }

private async Task SaveAnalytics()
{
    if (currentAnalytics == null || string.IsNullOrEmpty(userId)) return;

    try
    {
        await LocalStorageManager.Instance.SaveUserAnalytics(userId, currentAnalytics);
    }
    catch (Exception e)
    {
        Debug.LogError($"Error saving analytics: {e.Message}");
    }
}

public async void SyncToCloud()
{
    if (currentAnalytics == null || string.IsNullOrEmpty(userId)) return;

    try
    {
        var db = FirebaseFirestore.DefaultInstance;
        var analyticsRef = db.Collection("users").Document(userId).Collection("analytics").Document("overall");

        // Convert to Firestore-friendly dictionary
        var analyticsData = new Dictionary<string, object>
        {
            { "totalSessions", currentAnalytics.overall.totalSessions },
            { "totalStudyTime", currentAnalytics.overall.totalStudyTime },
            { "averageMastery", currentAnalytics.overall.averageMastery },
            { "topicMasteryLevels", currentAnalytics.overall.topicMasteryLevels },
            { "spacedRepetition", new Dictionary<string, object>
                {
                    { "retentionRate", currentAnalytics.overall.spacedRepMetrics.retentionRate },
                    { "intervalSuccessRates", currentAnalytics.overall.spacedRepMetrics.intervalSuccessRates },
                    { "averageEaseFactor", currentAnalytics.overall.spacedRepMetrics.averageEaseFactor },
                    { "totalReviews", currentAnalytics.overall.spacedRepMetrics.totalReviews }
                }
            },
            { "streaks", new Dictionary<string, object>
                {
                    { "current", currentAnalytics.overall.streaks.currentStreak },
                    { "best", currentAnalytics.overall.streaks.bestStreak },
                    { "lastStudyDate", Timestamp.FromDateTime(currentAnalytics.overall.streaks.lastStudyDate.ToUniversalTime()) }
                }
            },
            { "topicStats", currentAnalytics.topicStats.ToDictionary(
                kvp => kvp.Key,
                kvp => new Dictionary<string, object>
                {
                    { "masteryLevel", kvp.Value.masteryLevel },
                    { "questionsAttempted", kvp.Value.questionsAttempted },
                    { "averageResponseTime", kvp.Value.averageResponseTime },
                    { "retentionRate", kvp.Value.retentionRate },
                    { "lastStudied", Timestamp.FromDateTime(kvp.Value.lastStudied.ToUniversalTime()) }
                })
            },
            { "recentDays", currentAnalytics.recentDays.Select(day => new Dictionary<string, object>
                {
                    { "date", Timestamp.FromDateTime(day.date.ToUniversalTime()) },
                    { "questionsAttempted", day.questionsAttempted },
                    { "studyTime", day.studyTime },
                    { "topicsStudied", day.topicsStudied },
                    { "averageMastery", day.averageMastery },
                    { "correctAnswers", day.correctAnswers },
                    { "totalAnswers", day.totalAnswers }
                }).ToList()
            },
            { "lastUpdate", Timestamp.FromDateTime(DateTime.UtcNow) }
        };

        await analyticsRef.SetAsync(analyticsData, SetOptions.MergeAll);
        currentAnalytics.lastCloudSync = DateTime.UtcNow;
        await SaveAnalytics();
        
        Debug.Log("Successfully synced analytics to Firestore");
    }
    catch (Exception e)
    {
        Debug.LogError($"Error syncing to cloud: {e.Message}\nStack trace: {e.StackTrace}");
    }
}

       public UserAnalytics GetAnalytics()
       {
           return currentAnalytics;
       }

       private void OnApplicationQuit()
       {
           SyncToCloud();
       }
   }
}
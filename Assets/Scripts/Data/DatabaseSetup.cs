using UnityEngine;
using Firebase.Firestore;
using System.IO;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

public class DatabaseSetup : MonoBehaviour
{
    private FirebaseFirestore db;
    private readonly string jsonPath = "Assets/Scripts/Data/questions.json";
    private readonly string testUserId = "test_user_001";

    private async void Start()
    {
        db = FirebaseFirestore.DefaultInstance;
        await CreateHierarchy();
        await ImportQuestions();
        await CreateTestUser();
        Debug.Log("Database setup complete!");
    }

    private async Task CreateHierarchy()
    {
        try
        {
            var batch = db.StartBatch();

            var categoryRef = db.Collection("categories").Document("university");
            batch.Set(categoryRef, new { 
                name = "University", 
                order = 1,
                description = "University level courses"
            });

            var subjectRef = categoryRef.Collection("subjects").Document("computer_science");
            batch.Set(subjectRef, new { 
                name = "Computer Science",
                order = 1,
                description = "Computer Science fundamentals and advanced topics"
            });

            var topicRef = subjectRef.Collection("topics").Document("operating_systems_and_internetworking");
            batch.Set(topicRef, new { 
                name = "Operating Systems and Internetworking",
                order = 1,
                description = "Core concepts of OS and networking"
            });

            var subtopicRef = topicRef.Collection("subtopics").Document("OSI-5-processes-and-scheduling");
            batch.Set(subtopicRef, new { 
                name = "OSI - 5: Processes and Scheduling",
                order = 1,
                description = "Understanding processes and CPU scheduling",
                estimatedDuration = 30,
                questionCount = 0
            });

            await batch.CommitAsync();
            Debug.Log("Hierarchy created successfully");
        }
        catch (Exception e)
        {
            Debug.LogError($"Error creating hierarchy: {e.Message}");
        }
    }

    private async Task ImportQuestions()
    {
        try
        {
            string jsonContent = File.ReadAllText(jsonPath);
            var questionData = JsonConvert.DeserializeObject<QuestionData>(jsonContent);

            var subtopicRef = db.Collection("categories")
                .Document("university")
                .Collection("subjects")
                .Document("computer_science")
                .Collection("topics")
                .Document("operating_systems_and_internetworking")
                .Collection("subtopics")
                .Document("OSI-5-processes-and-scheduling");

            var questionsRef = subtopicRef.Collection("questions");
            var batch = db.StartBatch();
            int questionCount = 0;

            foreach (var question in questionData.questions)
            {
                var questionDoc = questionsRef.Document();
                var data = new Dictionary<string, object>
                {
                    { "questionText", question.Value.questionText },
                    { "options", question.Value.options },
                    { "correctAnswer", question.Value.correctAnswer },
                    { "explanation", question.Value.explanation },
                    { "difficulty", question.Value.difficulty },
                    { "uiDisplayMode", question.Value.uiDisplayMode },
                    { "tags", question.Value.tags },
                    { "createdAt", Timestamp.GetCurrentTimestamp() },
                    { "updatedAt", Timestamp.GetCurrentTimestamp() },
                    { "srMetadata", new Dictionary<string, object>
                        {
                            { "lastReviewDate", null },
                            { "nextReviewDate", null },
                            { "reviewCount", 0 },
                            { "easeFactor", 2.5 },
                            { "interval", 0 },
                            { "isLearning", true },
                            { "reviewHistory", new List<object>() }
                        }
                    },
                    { "analytics", new Dictionary<string, object>
                        {
                            { "performanceMetrics", new Dictionary<string, object>
                                {
                                    { "averageResponseTime", 0 },
                                    { "correctAttempts", 0 },
                                    { "incorrectAttempts", 0 },
                                    { "lastResponseTime", 0 },
                                    { "streakCount", 0 }
                                }
                            }
                        }
                    }
                };
                batch.Set(questionDoc, data);
                questionCount++;
            }

            batch.Update(subtopicRef, new Dictionary<string, object>
            {
                { "questionCount", questionCount }
            });

            await batch.CommitAsync();
            Debug.Log($"Imported {questionCount} questions successfully");
        }
        catch (Exception e)
        {
            Debug.LogError($"Error importing questions: {e.Message}");
        }
    }

    private async Task CreateTestUser()
    {
        try
        {
            var userRef = db.Collection("users").Document(testUserId);
            await userRef.SetAsync(new Dictionary<string, object>
            {
                { "createdAt", Timestamp.GetCurrentTimestamp() },
                { "lastLogin", Timestamp.GetCurrentTimestamp() },
                { "profile", new Dictionary<string, object>
                    {
                        { "displayName", "Test User" },
                        { "email", "test@example.com" }
                    }
                },
                { "progress", new Dictionary<string, object>
                    {
                        { "OSI-5-processes-and-scheduling", new Dictionary<string, object>
                            {
                                { "lastAccessed", Timestamp.GetCurrentTimestamp() },
                                { "completedQuestions", new List<string>() },
                                { "totalAttempts", 0 },
                                { "correctAnswers", 0 },
                                { "averageResponseTime", 0 },
                                { "streakCount", 0 },
                                { "masteryLevel", 0 }
                            }
                        }
                    }
                }
            });
            Debug.Log("Test user created successfully");
        }
        catch (Exception e)
        {
            Debug.LogError($"Error creating test user: {e.Message}");
        }
    }
}

[Serializable]
public class QuestionData
{
    public Dictionary<string, Question> questions;
}

[Serializable]
public class Question
{
    public string questionText;
    public List<string> options;
    public string correctAnswer;
    public string explanation;
    public int difficulty;
    public string uiDisplayMode;
    public List<string> tags;
}
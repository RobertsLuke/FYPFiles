using UnityEngine;
using Firebase.Firestore;
using System.Collections.Generic;
using System.Threading.Tasks;
using UnityEngine.UI;

public class QuestionPopulator : MonoBehaviour
{
    private FirebaseFirestore db;

    private void Start()
    {
        db = FirebaseFirestore.DefaultInstance;
    }

    public async void PopulateQuestions()
    {
        try
        {
            // Agile Methods Questions
            await PopulateAgileQuestions();
            
            // Calculus Questions
            await PopulateCalculusQuestions();
            
            // Data Structures Questions
            await PopulateDataStructuresQuestions();
            
            Debug.Log("Successfully populated all questions");
        }
        catch (System.Exception e)
        {
            Debug.LogError($"Error populating questions: {e.Message}");
        }
    }

    private async Task PopulateAgileQuestions()
    {
        var agileQuestions = new List<Dictionary<string, object>>
        {
            new Dictionary<string, object>
            {
                { "questionText", "What is the primary purpose of a Sprint Retrospective?" },
                { "options", new List<string> {
                    "Planning future work",
                    "Reviewing and improving team processes",
                    "Demonstrating completed work",
                    "Assigning tasks to team members"
                }},
                { "correctAnswer", "Reviewing and improving team processes" },
                { "explanation", "Sprint Retrospectives focus on process improvement and team reflection." },
                { "difficulty", 3 },
                { "tags", new List<string> { "agile", "scrum", "ceremonies" } },
                { "uiDisplayMode", "multiple-choice-2x2" },
                { "performanceMetrics", new Dictionary<string, object> {
                    { "averageResponseTime", 0 },
                    { "correctAttempts", 0 },
                    { "incorrectAttempts", 0 },
                    { "lastResponseTime", 0 },
                    { "streakCount", 0 }
                }},
                { "srMetadata", new Dictionary<string, object> {
                    { "easeFactor", 2.5 },
                    { "interval", 0 },
                    { "isLearning", true },
                    { "reviewCount", 0 }
                }}
            },
            // Add more agile questions here
        };

        var questionsRef = db.Collection("study_sets").Document("8FTahkSzjQvOI5YoIYP9").Collection("questions");
        foreach (var question in agileQuestions)
        {
            await questionsRef.AddAsync(question);
        }
    }

    private async Task PopulateCalculusQuestions()
    {
        var calculusQuestions = new List<Dictionary<string, object>>
        {
            new Dictionary<string, object>
            {
                { "questionText", "What is the derivative of x²?" },
                { "options", new List<string> {
                    "x",
                    "2x",
                    "2",
                    "x³"
                }},
                { "correctAnswer", "2x" },
                { "explanation", "The power rule states that the derivative of x^n is nx^(n-1). For x², n=2, so the derivative is 2x." },
                { "difficulty", 2 },
                { "tags", new List<string> { "derivatives", "power-rule", "basic-calculus" } },
                { "uiDisplayMode", "multiple-choice-2x2" },
                { "performanceMetrics", new Dictionary<string, object> {
                    { "averageResponseTime", 0 },
                    { "correctAttempts", 0 },
                    { "incorrectAttempts", 0 },
                    { "lastResponseTime", 0 },
                    { "streakCount", 0 }
                }},
                { "srMetadata", new Dictionary<string, object> {
                    { "easeFactor", 2.5 },
                    { "interval", 0 },
                    { "isLearning", true },
                    { "reviewCount", 0 }
                }}
            },
            // Add more calculus questions here
        };

        var questionsRef = db.Collection("study_sets").Document("hcjOCm9NEtErt0nQIB2S").Collection("questions");
        foreach (var question in calculusQuestions)
        {
            await questionsRef.AddAsync(question);
        }
    }

    private async Task PopulateDataStructuresQuestions()
    {
        var dsQuestions = new List<Dictionary<string, object>>
        {
            new Dictionary<string, object>
            {
                { "questionText", "What is the time complexity of inserting an element at the end of an array list?" },
                { "options", new List<string> {
                    "O(1) amortized",
                    "O(n)",
                    "O(log n)",
                    "O(n²)"
                }},
                { "correctAnswer", "O(1) amortized" },
                { "explanation", "While array resizing may occasionally require O(n) time, the amortized time complexity for insertion at the end is O(1)." },
                { "difficulty", 2 },
                { "tags", new List<string> { "arrays", "time-complexity", "data-structures" } },
                { "uiDisplayMode", "multiple-choice-2x2" },
                { "performanceMetrics", new Dictionary<string, object> {
                    { "averageResponseTime", 0 },
                    { "correctAttempts", 0 },
                    { "incorrectAttempts", 0 },
                    { "lastResponseTime", 0 },
                    { "streakCount", 0 }
                }},
                { "srMetadata", new Dictionary<string, object> {
                    { "easeFactor", 2.5 },
                    { "interval", 0 },
                    { "isLearning", true },
                    { "reviewCount", 0 }
                }}
            },
            // Add more data structures questions here
        };

        var questionsRef = db.Collection("study_sets").Document("sJADguhTbT9nPieR1InS").Collection("questions");
        foreach (var question in dsQuestions)
        {
            await questionsRef.AddAsync(question);
        }
    }
}
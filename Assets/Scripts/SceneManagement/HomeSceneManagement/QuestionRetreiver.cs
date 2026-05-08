using UnityEngine;
using Firebase.Firestore;
using System.Collections.Generic;
using System.Threading.Tasks;

public class QuestionsRetriever : MonoBehaviour
{
    private FirebaseFirestore db;

    private class QuestionData
    {
        public string QuestionText { get; set; }
        public string CorrectAnswer { get; set; }
        public Dictionary<string, object> AdditionalData { get; set; }
    }

    private async void Start()
    {
        db = FirebaseFirestore.DefaultInstance;
        await RetrieveAllQuestions();
    }

    private async Task RetrieveAllQuestions()
    {
        Debug.Log("Starting to retrieve all questions...");
        try
        {
            var categoriesSnapshot = await db.Collection("categories").GetSnapshotAsync();
            foreach (var categoryDoc in categoriesSnapshot.Documents)
            {
                string categoryId = categoryDoc.Id;

                var subjectsSnapshot = await db.Collection("categories")
                    .Document(categoryId)
                    .Collection("subjects")
                    .GetSnapshotAsync();

                foreach (var subjectDoc in subjectsSnapshot.Documents)
                {
                    string subjectId = subjectDoc.Id;

                    var topicsSnapshot = await db.Collection("categories")
                        .Document(categoryId)
                        .Collection("subjects")
                        .Document(subjectId)
                        .Collection("topics")
                        .GetSnapshotAsync();

                    foreach (var topicDoc in topicsSnapshot.Documents)
                    {
                        string topicId = topicDoc.Id;

                        var subtopicsSnapshot = await db.Collection("categories")
                            .Document(categoryId)
                            .Collection("subjects")
                            .Document(subjectId)
                            .Collection("topics")
                            .Document(topicId)
                            .Collection("subtopics")
                            .GetSnapshotAsync();

                        foreach (var subtopicDoc in subtopicsSnapshot.Documents)
                        {
                            string subtopicId = subtopicDoc.Id;

                            var questionsSnapshot = await db.Collection("categories")
                                .Document(categoryId)
                                .Collection("subjects")
                                .Document(subjectId)
                                .Collection("topics")
                                .Document(topicId)
                                .Collection("subtopics")
                                .Document(subtopicId)
                                .Collection("questions")
                                .GetSnapshotAsync();

                            foreach (var questionDoc in questionsSnapshot.Documents)
                            {
                                var questionData = new QuestionData
                                {
                                    QuestionText = questionDoc.GetValue<string>("questionText"),
                                    CorrectAnswer = questionDoc.GetValue<string>("correctAnswer"),
                                    AdditionalData = questionDoc.ToDictionary()
                                };

                                LogQuestionData(questionData);
                            }
                        }
                    }
                }
            }

            Debug.Log("Finished retrieving all questions.");
        }
        catch (System.Exception e)
        {
            Debug.LogError($"Error retrieving questions: {e.Message}");
        }
    }

    private void LogQuestionData(QuestionData questionData)
    {
        Debug.Log("\n------------------------------");
        Debug.Log($"Question Text: {questionData.QuestionText}");
        Debug.Log($"Correct Answer: {questionData.CorrectAnswer}");

        Debug.Log("Additional Data:");
        foreach (var kvp in questionData.AdditionalData)
        {
            Debug.Log($"{kvp.Key}: {kvp.Value}");
        }

        Debug.Log("------------------------------\n");
    }
}

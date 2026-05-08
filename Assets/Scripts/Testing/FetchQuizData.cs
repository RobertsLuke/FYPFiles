using Firebase.Firestore;
using Firebase.Extensions;
using Firebase;
using System.Collections.Generic;
using UnityEngine;

public class FetchQuizData : MonoBehaviour
{
    private FirebaseFirestore _firestore;
    private bool isFirebaseReady = false; // Flag to track Firebase readiness

    void Start()
    {
        // Initialise Firebase
        FirebaseApp.CheckAndFixDependenciesAsync().ContinueWithOnMainThread(task => {
            if (task.Result == DependencyStatus.Available)
            {
                Debug.Log("Firebase is ready to use!");
                FirebaseApp.DefaultInstance.Options.DatabaseUrl = new System.Uri("https://youvsthechu.firebasedatabase.app/");
                Debug.Log("Database URL set.");

                // Mark Firebase as ready
                isFirebaseReady = true;

                // Initialise Firestore
                _firestore = FirebaseFirestore.DefaultInstance;

                // Now fetch the quiz data
                FetchQuiz("dachshunds_quiz");
            }
            else
            {
                Debug.LogError($"Could not resolve Firebase dependencies: {task.Result}");
            }
        });
    }

    void FetchQuiz(string quizId)
    {
        if (!isFirebaseReady)
        {
            Debug.LogWarning("Firebase is not ready yet. FetchQuiz cannot proceed.");
            return;
        }

        Debug.Log($"Attempting to fetch quiz with ID: {quizId}");

        _firestore.Collection("quizzes").Document(quizId).GetSnapshotAsync().ContinueWithOnMainThread(task => {
            if (task.IsFaulted || task.IsCanceled)
            {
                Debug.LogError($"Failed to fetch quiz data: {task.Exception}");
                return;
            }

            if (task.IsCompleted)
            {
                DocumentSnapshot snapshot = task.Result;

                if (snapshot.Exists)
                {
                    Debug.Log($"Quiz document found. Title: {snapshot.GetValue<string>("title")}");

                    // Retrieve and parse the questions array
                    var questions = snapshot.GetValue<List<Dictionary<string, object>>>("questions");

                    if (questions == null || questions.Count == 0)
                    {
                        Debug.LogWarning("No questions found in the quiz document.");
                        return;
                    }

                    Debug.Log($"Number of questions: {questions.Count}");

                    foreach (var question in questions)
                    {
                        if (question.ContainsKey("question"))
                        {
                            Debug.Log($"Question: {question["question"]}");
                        }
                        else
                        {
                            Debug.LogWarning("Missing 'question' field in one of the questions.");
                            continue;
                        }

                        if (question.ContainsKey("options"))
                        {
                            var options = (List<object>)question["options"];
                            foreach (var option in options)
                            {
                                Debug.Log($"Option: {option}");
                            }
                        }
                        else
                        {
                            Debug.LogWarning("Missing 'options' field in one of the questions.");
                        }

                        if (question.ContainsKey("correctAnswer"))
                        {
                            Debug.Log($"Correct Answer: {question["correctAnswer"]}");
                        }
                        else
                        {
                            Debug.LogWarning("Missing 'correctAnswer' field in one of the questions.");
                        }
                    }
                }
                else
                {
                    Debug.LogError("Quiz document does not exist in the Firestore database.");
                }
            }
        });
    }
}

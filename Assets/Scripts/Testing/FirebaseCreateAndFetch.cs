// using Firebase.Firestore;
// using Firebase.Extensions;
// using System.Collections.Generic;
// using UnityEngine;

// public class FirebaseCreateAndFetch : MonoBehaviour
// {
//     private FirebaseFirestore _firestore;

//     void Start()
//     {
//         // Initialize Firestore
//         _firestore = FirebaseFirestore.DefaultInstance;

//         // Step 1: Create Data in Firestore
//         CreateQuizData();

//         // Step 2: Fetch the Created Data
//         FetchQuiz("dachshunds_quiz");
//     }

//     void CreateQuizData()
//     {
//         Debug.Log("Creating quiz data in Firestore...");

//         // Define quiz data
//         Dictionary<string, object> quizData = new Dictionary<string, object>
//         {
//             { "title", "Dachshunds Quiz" },
//             {
//                 "questions", new List<Dictionary<string, object>>
//                 {
//                     new Dictionary<string, object>
//                     {
//                         { "question", "What is a Dachshund's nickname?" },
//                         { "options", new List<string> { "Sausage Dog", "Hound", "Weiner Dog", "Shorty" } },
//                         { "correctAnswer", "Sausage Dog" }
//                     },
//                     new Dictionary<string, object>
//                     {
//                         { "question", "What country did Dachshunds originate from?" },
//                         { "options", new List<string> { "Germany", "France", "USA", "Italy" } },
//                         { "correctAnswer", "Germany" }
//                     },
//                     new Dictionary<string, object>
//                     {
//                         { "question", "What were Dachshunds originally bred to do?" },
//                         { "options", new List<string> { "Hunting badgers", "Herding sheep", "Pulling sleds", "Racing" } },
//                         { "correctAnswer", "Hunting badgers" }
//                     }
//                 }
//             }
//         };

//         // Add data to Firestore
//         _firestore.Collection("quizzes").Document("dachshunds_quiz").SetAsync(quizData).ContinueWithOnMainThread(task => {
//             if (task.IsCompleted)
//             {
//                 Debug.Log("Quiz data created successfully!");
//             }
//             else
//             {
//                 Debug.LogError($"Failed to create quiz data: {task.Exception}");
//             }
//         });
//     }

//     void FetchQuiz(string quizId)
//     {
//         Debug.Log($"Attempting to fetch quiz with ID: {quizId}");

//         _firestore.Collection("quizzes").Document(quizId).GetSnapshotAsync().ContinueWithOnMainThread(task => {
//             if (task.IsFaulted || task.IsCanceled)
//             {
//                 Debug.LogError($"Failed to fetch quiz data: {task.Exception}");
//                 return;
//             }

//             if (task.IsCompleted)
//             {
//                 DocumentSnapshot snapshot = task.Result;

//                 if (snapshot.Exists)
//                 {
//                     Debug.Log($"Quiz document found. Title: {snapshot.GetValue<string>("title")}");

//                     // Retrieve and parse the questions array
//                     var questions = snapshot.GetValue<List<Dictionary<string, object>>>("questions");

//                     if (questions == null || questions.Count == 0)
//                     {
//                         Debug.LogWarning("No questions found in the quiz document.");
//                         return;
//                     }

//                     Debug.Log($"Number of questions: {questions.Count}");

//                     foreach (var question in questions)
//                     {
//                         if (question.ContainsKey("question"))
//                         {
//                             Debug.Log($"Question: {question["question"]}");
//                         }
//                         else
//                         {
//                             Debug.LogWarning("Missing 'question' field.");
//                         }

//                         if (question.ContainsKey("options"))
//                         {
//                             var options = (List<object>)question["options"];
//                             foreach (var option in options)
//                             {
//                                 Debug.Log($"Option: {option}");
//                             }
//                         }
//                         else
//                         {
//                             Debug.LogWarning("Missing 'options' field.");
//                         }

//                         if (question.ContainsKey("correctAnswer"))
//                         {
//                             Debug.Log($"Correct Answer: {question["correctAnswer"]}");
//                         }
//                         else
//                         {
//                             Debug.LogWarning("Missing 'correctAnswer' field.");
//                         }
//                     }
//                 }
//                 else
//                 {
//                     Debug.LogError("Quiz document does not exist in Firestore.");
//                 }
//             }
//         });
//     }
// }
// // Next steps:
// // Populate the level maps with quizes, probably go question arrays or smth we will figure that out
// // Also then can have 'exam' levels which review lots or lots at random from before.
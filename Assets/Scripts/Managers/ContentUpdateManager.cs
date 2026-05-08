using UnityEngine;
using UnityEngine.UI;
using System.Collections.Generic;
using Firebase.Firestore;
using System.Threading.Tasks;
using System;
using YVTC.Data;
using Newtonsoft.Json;

public class ContentUpdateManager : MonoBehaviour
{
    [SerializeField] private Button updateButton;
    [SerializeField] private TextAsset contentJson;
    private FirebaseFirestore db;

    [System.Serializable]
    private class ContentUpdate
    {
        public string setId;
        public string title;
        public List<QuestionDataStorage> questions;
        public long lastUpdated;
    }

    private void Start()
    {
        Debug.Log("ContentUpdateManager starting...");
        db = FirebaseFirestore.DefaultInstance;
        
        if(updateButton == null)
        {
            Debug.LogError("Update button reference is null!");
            updateButton = GetComponent<Button>();
        }
        
        if(contentJson == null)
        {
            Debug.LogError("No JSON file assigned in inspector!");
        }

        if(db == null)
        {
            Debug.LogError("Firebase DB instance is null!");
        }

        if(updateButton != null)
        {
            Debug.Log("Setting up button listener");
            updateButton.onClick.AddListener(() => {
                Debug.Log("Update button clicked");
                OnUpdateContentClicked();
            });
        }
        else
        {
            Debug.LogError("Could not find button component!");
        }
    }

    private async void OnUpdateContentClicked()
    {
        Debug.Log("Starting content update process...");
        
        if (contentJson == null)
        {
            Debug.LogError("No JSON file assigned! Please assign a JSON file in the inspector.");
            return;
        }

        if (db == null)
        {
            Debug.LogError("Firebase DB is null! Trying to reinitialize...");
            db = FirebaseFirestore.DefaultInstance;
            if (db == null)
            {
                Debug.LogError("Failed to initialize Firebase DB!");
                return;
            }
        }

        Debug.Log("Attempting to parse JSON content...");
        updateButton.interactable = false;

        try
        {
            string jsonContent = contentJson.text;
            Debug.Log($"Raw JSON content: {jsonContent}");

            try
            {
                var content = JsonConvert.DeserializeObject<ContentUpdate>(jsonContent, new JsonSerializerSettings 
                { 
                    Error = (sender, args) => 
                    {
                        Debug.LogError($"JSON Error: {args.ErrorContext.Error.Message}");
                        args.ErrorContext.Handled = true;
                    },
                    MissingMemberHandling = MissingMemberHandling.Error
                });
                
                if (content == null)
                {
                    Debug.LogError("Deserialized content is null!");
                    return;
                }

                // Generate setId if not provided
                if (string.IsNullOrEmpty(content.setId))
                {
                    content.setId = Guid.NewGuid().ToString();
                    Debug.Log($"Generated new study set ID: {content.setId}");
                }

                Debug.Log($"Using study set ID: {content.setId}");
                Debug.Log($"Found {content.questions?.Count ?? 0} questions to update");

                if (content.questions == null || content.questions.Count == 0)
                {
                    Debug.LogError("No questions found in JSON!");
                    return;
                }

                await UpdateStudySetContent(content.setId, content.title, content.questions);
                Debug.Log("Content update completed successfully!");
            }
            catch (JsonReaderException jex)
            {
                Debug.LogError($"JSON parsing error: {jex.Message} at line {jex.LineNumber}, position {jex.LinePosition}");
            }
            catch (JsonSerializationException jex)
            {
                Debug.LogError($"JSON serialization error: {jex.Message}");
            }
        }
        catch(Exception e)
        {
            Debug.LogError($"Error updating content: {e.Message}\nStack trace: {e.StackTrace}");
        }
        finally
        {
            if (updateButton != null)
            {
                updateButton.interactable = true;
            }
        }
    }

    private async Task UpdateStudySetContent(string setId, string title, List<QuestionDataStorage> questions)
    {
        Debug.Log($"Updating study set {setId} with {questions.Count} questions");

        var batch = db.StartBatch();
        int batchCount = 0;
        
        foreach(var question in questions)
        {
            // Only generate new ID if one isn't provided
            if (string.IsNullOrEmpty(question.id))
            {
                question.id = Guid.NewGuid().ToString();
                Debug.Log($"Generated new ID for question: {question.id}");
            }

            var questionRef = db.Collection("study_sets")
                .Document(setId)
                .Collection("questions")
                .Document(question.id);

            var questionData = new Dictionary<string, object>
            {
                { "questionText", question.questionText },
                { "correctAnswer", question.correctAnswer },
                { "explanation", question.explanation },
                { "difficulty", question.difficulty },
                { "uiDisplayMode", question.uiDisplayMode },
                { "options", question.options },
                { "tags", question.tags },
                { "updatedAt", Timestamp.GetCurrentTimestamp() }
            };

            Debug.Log($"Adding/Updating question: {question.id} - {question.questionText}");
            batch.Set(questionRef, questionData, SetOptions.MergeAll);
            batchCount++;

            if (batchCount >= 500)
            {
                await batch.CommitAsync();
                Debug.Log("Committed batch of 500 questions");
                batch = db.StartBatch();
                batchCount = 0;
            }
        }

        if (batchCount > 0)
        {
            await batch.CommitAsync();
            Debug.Log($"Committed final batch of {batchCount} questions");
        }

        // Update study set metadata
        var setRef = db.Collection("study_sets").Document(setId);
        var existingQuestions = await setRef.Collection("questions").GetSnapshotAsync();
        int totalQuestions = existingQuestions.Count;

        var setData = new Dictionary<string, object>
        {
            { "questionCount", totalQuestions },
            { "updatedAt", Timestamp.GetCurrentTimestamp() }
        };

        // Add title to metadata if provided
        if (!string.IsNullOrEmpty(title))
        {
            setData["title"] = title;
        }

        await setRef.SetAsync(setData, SetOptions.MergeAll);
        Debug.Log($"Updated study set metadata. Total questions: {totalQuestions}");
    }

    private void OnDestroy()
    {
        if (updateButton != null)
        {
            updateButton.onClick.RemoveAllListeners();
        }
    }
}
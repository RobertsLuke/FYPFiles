using UnityEngine;
using System.Collections.Generic;
using System.Linq;
using YVTC.Data;

namespace YVTC.Managers
{
    public class QuestionDataManager : MonoBehaviour
    {
        private static QuestionDataManager instance;
        public static QuestionDataManager Instance
        {
            get
            {
                if (instance == null)
                {
                    instance = FindFirstObjectByType<QuestionDataManager>();
                    if (instance == null)
                    {
                        GameObject go = new GameObject("QuestionDataManager");
                        instance = go.AddComponent<QuestionDataManager>();
                        DontDestroyOnLoad(go);
                    }
                }
                return instance;
            }
        }

        private Dictionary<string, QuestionDataStorage> loadedQuestions = new Dictionary<string, QuestionDataStorage>();

        private void Awake()
        {
            if (instance != null && instance != this)
            {
                Destroy(gameObject);
                return;
            }
            instance = this;
            DontDestroyOnLoad(gameObject);
            LoadStoredQuestions();
        }

        private void LoadStoredQuestions()
        {
            var questionIds = GetStoredQuestionIds();
            foreach (string id in questionIds)
            {
                var question = GetStoredQuestion(id);
                if (question != null)
                {
                    loadedQuestions[id] = question;
                }
            }
            Debug.Log($"Loaded {loadedQuestions.Count} questions from storage");
        }

        public void SaveQuestionToStorage(QuestionDataStorage questionData)
        {
            var serializableData = new SerializableQuestionData
            {
                id = questionData.id,
                questionText = questionData.questionText,
                correctAnswer = questionData.correctAnswer,
                explanation = questionData.explanation,
                difficulty = questionData.difficulty,
                uiDisplayMode = questionData.uiDisplayMode,
                path = questionData.path,
                optionsJson = JsonUtility.ToJson(new SerializableList<string> { items = questionData.options }),
                tagsJson = JsonUtility.ToJson(new SerializableList<string> { items = questionData.tags }),
                analyticsJson = SerializableDictionary.Serialize(questionData.analytics),
                srMetadataJson = SerializableDictionary.Serialize(questionData.srMetadata)
            };

            string key = $"Question_{questionData.id}";
            string json = JsonUtility.ToJson(serializableData);
            PlayerPrefs.SetString(key, json);
            
            var questionIds = GetStoredQuestionIds();
            if (!questionIds.Contains(questionData.id))
            {
                questionIds.Add(questionData.id);
                PlayerPrefs.SetString("StoredQuestionIds", 
                    JsonUtility.ToJson(new SerializableList<string> { items = questionIds }));
            }
            
            PlayerPrefs.Save();
            loadedQuestions[questionData.id] = questionData;
            Debug.Log($"Saved question to storage: {questionData.id}");
        }

        public List<string> GetStoredQuestionIds()
        {
            string json = PlayerPrefs.GetString("StoredQuestionIds", "");
            if (string.IsNullOrEmpty(json))
                return new List<string>();
                
            var serializableList = JsonUtility.FromJson<SerializableList<string>>(json);
            return serializableList?.items ?? new List<string>();
        }

        public QuestionDataStorage GetStoredQuestion(string questionId)
        {
            if (loadedQuestions.ContainsKey(questionId))
            {
                return loadedQuestions[questionId];
            }

            string json = PlayerPrefs.GetString($"Question_{questionId}", "");
            if (string.IsNullOrEmpty(json))
                return null;
                
            var serializableData = JsonUtility.FromJson<SerializableQuestionData>(json);
            
            var questionData = new QuestionDataStorage
            {
                id = serializableData.id,
                questionText = serializableData.questionText,
                correctAnswer = serializableData.correctAnswer,
                explanation = serializableData.explanation,
                difficulty = serializableData.difficulty,
                uiDisplayMode = serializableData.uiDisplayMode,
                path = serializableData.path,
                options = JsonUtility.FromJson<SerializableList<string>>(serializableData.optionsJson)?.items 
                    ?? new List<string>(),
                tags = JsonUtility.FromJson<SerializableList<string>>(serializableData.tagsJson)?.items 
                    ?? new List<string>()
            };

            // Handle dictionaries
            questionData.analytics = SerializableDictionary.Deserialize(serializableData.analyticsJson);
            questionData.srMetadata = SerializableDictionary.Deserialize(serializableData.srMetadataJson);

            loadedQuestions[questionId] = questionData;
            return questionData;
        }

        public void ClearAllStoredQuestions()
        {
            var questionIds = GetStoredQuestionIds();
            foreach (string id in questionIds)
            {
                PlayerPrefs.DeleteKey($"Question_{id}");
            }
            PlayerPrefs.DeleteKey("StoredQuestionIds");
            PlayerPrefs.Save();
            loadedQuestions.Clear();
            Debug.Log("Cleared all stored questions");
        }

        public List<QuestionDataStorage> GetAllLoadedQuestions()
        {
            return new List<QuestionDataStorage>(loadedQuestions.Values);
        }
    }
}
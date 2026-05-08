// File: Assets/Scripts/Data/QuestionDataStructures.cs
using System;
using System.Collections.Generic;

namespace YVTC.Data
{
    [Serializable]
    public class QuestionDataStorage
    {
        public string id;
        public string questionText;
        public string correctAnswer;
        public string explanation;
        public int difficulty;
        public string uiDisplayMode;
        public List<string> options;
        public List<string> tags;
        public Dictionary<string, object> analytics;
        public Dictionary<string, object> srMetadata;
        public string path; // Firestore path

        public QuestionDataStorage()
        {
            options = new List<string>();
            tags = new List<string>();
            analytics = new Dictionary<string, object>();
            srMetadata = new Dictionary<string, object>();
        }

        // Returns the full Firestore document path for this question
        public string GetFirestorePath()
        {
            return string.IsNullOrEmpty(path) ? null : $"{path}/questions/{id}";
        }
    }

    [Serializable]
    public class SerializableQuestionData
    {
        public string id;
        public string questionText;
        public string correctAnswer;
        public string explanation;
        public int difficulty;
        public string uiDisplayMode;
        public string optionsJson;
        public string tagsJson;
        public string analyticsJson;
        public string srMetadataJson;
        public string path;
        public string subtopicPath; 
    }

    [Serializable]
    public class SerializableList<T>
    {
        public List<T> items = new List<T>();
    }

    [Serializable]
    public class SerializableDictionary
    {
        public List<string> keys = new List<string>();
        public List<string> values = new List<string>();

        public static string Serialize(Dictionary<string, object> dict)
        {
            var sd = new SerializableDictionary();
            foreach (var kvp in dict)
            {
                sd.keys.Add(kvp.Key);
                sd.values.Add(kvp.Value?.ToString() ?? "");
            }
            return UnityEngine.JsonUtility.ToJson(sd);
        }

        public static Dictionary<string, object> Deserialize(string json)
        {
            if (string.IsNullOrEmpty(json)) return new Dictionary<string, object>();
            
            var sd = UnityEngine.JsonUtility.FromJson<SerializableDictionary>(json);
            var dict = new Dictionary<string, object>();
            
            for (int i = 0; i < sd.keys.Count; i++)
            {
                dict[sd.keys[i]] = sd.values[i];
            }
            
            return dict;
        }
    }

    [Serializable]
    public class TopicSelectionPath
    {
        public string categoryId;
        public string subjectId;
        public string topicId;
        public string subtopicId;
        
        public TopicSelectionPath() { }
        
        public TopicSelectionPath(string cat, string subj, string topic, string subtopic)
        {
            categoryId = cat;
            subjectId = subj;
            topicId = topic;
            subtopicId = subtopic;
        }

        public string GetFullPath()
        {
            return $"categories/{categoryId}/subjects/{subjectId}/topics/{topicId}/subtopics/{subtopicId}";
        }
    }

    [Serializable]
    public class QuestionRating
    {
        public int rating;
        public string timestamp;
        public bool isCorrect;

        public QuestionRating(int rating, bool isCorrect, DateTime timestamp)
        {
            this.rating = rating;
            this.isCorrect = isCorrect;
            this.timestamp = timestamp.ToString("o");
        }
    }
}

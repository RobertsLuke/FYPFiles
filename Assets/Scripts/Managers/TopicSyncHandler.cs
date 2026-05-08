using UnityEngine;
using System.Collections.Generic;
using System.Threading.Tasks;
using System.Linq;

namespace YVTC.Managers
{
    public class TopicSyncHandler : MonoBehaviour
    {
        [Header("References")]
        [SerializeField] private TopicConfirmationButton confirmationButton;
        [SerializeField] private bool debugMode = true;

        private LocalStorageManager storageManager;

        private void Awake()
        {
            storageManager = LocalStorageManager.Instance;
            
            if (confirmationButton == null)
            {
                Debug.LogError("TopicConfirmationButton reference is missing! Please assign it in the inspector.");
                return;
            }

            // Subscribe to the confirmation event
            confirmationButton.OnTopicConfirmed += HandleTopicConfirmed;

            if (debugMode)
            {
                Debug.Log($"<color=#00ff00>TopicSyncHandler initialized</color>");
                Debug.Log($"ConfirmationButton found: {confirmationButton != null}");
                Debug.Log($"StorageManager instance found: {storageManager != null}");
            }
        }

        private async void HandleTopicConfirmed(string topic)
        {
            if (debugMode)
            {
                Debug.Log($"<color=#00ffff>Starting sync process for topic: {topic}</color>");
            }

            await SyncAndDebugQuestions();
        }

        private async Task SyncAndDebugQuestions()
        {
            if (debugMode)
            {
                LogSelectedTopics();
            }

            // Store pre-sync question count for comparison
            Dictionary<string, int> preSyncCounts = GetCurrentQuestionCounts();
            
            if (debugMode)
            {
                Debug.Log("<color=#ffff00>Starting Firebase sync...</color>");
            }

            // Perform the sync
            await storageManager.SyncQuestionsWithFirebase();

            // Get post-sync counts and compare
            Dictionary<string, int> postSyncCounts = GetCurrentQuestionCounts();
            CompareAndLogQuestionCounts(preSyncCounts, postSyncCounts);
        }

        private void LogSelectedTopics()
        {
            var selectedTopics = storageManager.GetSelectedTopics();
            Debug.Log($"<color=#00ff00>Currently selected topics ({selectedTopics.Count}):</color>");
            foreach (var topic in selectedTopics)
            {
                Debug.Log($"- Path: {topic.GetFullPath()}");
                Debug.Log($"  Category: {topic.categoryId}");
                Debug.Log($"  Subject: {topic.subjectId}");
                Debug.Log($"  Topic: {topic.topicId}");
                Debug.Log($"  Subtopic: {topic.subtopicId}");
            }
        }

        private Dictionary<string, int> GetCurrentQuestionCounts()
        {
            var counts = new Dictionary<string, int>();
            var selectedTopics = storageManager.GetSelectedTopics();

            foreach (var topic in selectedTopics)
            {
                string path = topic.GetFullPath();
                var questions = storageManager.GetQuestionsForSubtopic(path);
                counts[path] = questions.Count;
            }

            return counts;
        }

        private void CompareAndLogQuestionCounts(
            Dictionary<string, int> preCounts, 
            Dictionary<string, int> postCounts)
        {
            Debug.Log("<color=#00ffff>=== Sync Results ===</color>");

            foreach (var postCount in postCounts)
            {
                string path = postCount.Key;
                int newCount = postCount.Value;
                int oldCount = preCounts.ContainsKey(path) ? preCounts[path] : 0;
                int difference = newCount - oldCount;

                string colorCode = difference > 0 ? "#00ff00" : (difference < 0 ? "#ff0000" : "#ffffff");
                Debug.Log($"<color={colorCode}>Path: {path}</color>");
                Debug.Log($"  Previous count: {oldCount}");
                Debug.Log($"  New count: {newCount}");
                Debug.Log($"  Difference: {difference:+#;-#;0}");
            }

            // Check for removed paths
            var removedPaths = preCounts.Keys.Except(postCounts.Keys);
            foreach (var path in removedPaths)
            {
                Debug.Log($"<color=#ff0000>Path removed: {path} (Previously had {preCounts[path]} questions)</color>");
            }
        }

        private void OnDestroy()
        {
            if (confirmationButton != null)
            {
                confirmationButton.OnTopicConfirmed -= HandleTopicConfirmed;
            }
        }
    }
}
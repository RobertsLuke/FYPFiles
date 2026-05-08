using UnityEngine;
using UnityEngine.UI;
using YVTC.Managers;
using System.Threading.Tasks;

namespace YVTC.UI
{
    [RequireComponent(typeof(Button))]
    public class ReturnToLevel : MonoBehaviour
    {
        private Button button;

        private void Start()
        {
            button = GetComponent<Button>();

            // Assign the new method to handle sync and scene transition
            button.onClick.AddListener(OnReturnToLevel);
        }

        private async void OnReturnToLevel()
        {
            Debug.Log("Syncing analytics before exiting the level...");

            // Sync analytics to Firebase before loading the level scene
            await SyncAnalyticsToCloud();

            // Once sync completes, load the level scene
            TransitionManager.Instance.LoadLevelScene();
        }

        private async Task SyncAnalyticsToCloud()
        {
            try
            {
                // Call the AnalyticsManager's sync method
                AnalyticsManager.Instance.SyncToCloud();
                Debug.Log("Analytics sync complete.");
            }
            catch (System.Exception e)
            {
                Debug.LogError($"Error syncing analytics: {e.Message}");
            }
        }

        private void OnDestroy()
        {
            // Clean up the listener when the object is destroyed
            if (button != null)
            {
                button.onClick.RemoveAllListeners();
            }
        }
    }
}

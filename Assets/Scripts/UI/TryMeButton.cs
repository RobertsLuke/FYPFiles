using UnityEngine;
using UnityEngine.UI;
using YVTC.Managers;

namespace YVTC.UI
{
    public class TryMeButton : MonoBehaviour
    {
        private Button button;

        private void Awake()
        {
            button = GetComponent<Button>();
            if (button != null)
            {
                button.onClick.AddListener(OnTryMeClicked);
            }
        }

        private async void OnTryMeClicked()
        {
            // Disable button to prevent multiple clicks
            button.interactable = false;
            
            try
            {
                await TrialManager.Instance.StartTrialMode();
            }
            catch (System.Exception e)
            {
                Debug.LogError($"Error in try me button: {e.Message}");
                // Re-enable button if there was an error
                button.interactable = true;
            }
        }

        private void OnDestroy()
        {
            if (button != null)
            {
                button.onClick.RemoveListener(OnTryMeClicked);
            }
        }
    }
}
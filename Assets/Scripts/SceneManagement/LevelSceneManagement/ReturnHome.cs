using UnityEngine;
using UnityEngine.UI;
using YVTC.Managers;

namespace YVTC.UI
{
    [RequireComponent(typeof(Button))]
    public class ReturnHome : MonoBehaviour
    {
        private Button button;

        private void Start()
        {
            // Get the button component
            button = GetComponent<Button>();
            
            // Assign the transition manager's load home scene method
            button.onClick.AddListener(() => TransitionManager.Instance.LoadHomeScene());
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
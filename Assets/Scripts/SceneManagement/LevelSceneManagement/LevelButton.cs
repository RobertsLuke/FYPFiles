using UnityEngine;
using TMPro;
using UnityEngine.UI;
using YVTC.Managers;

namespace YVTC.UI 
{
    public class LevelButton : MonoBehaviour
    {
        [Header("Debug")]
        [SerializeField] private bool debugMode = true;

        [Header("UI References")]
        [SerializeField] private TextMeshProUGUI levelText;
        
        // Keep these serialized but hidden if you might need them later
        [SerializeField, HideInInspector] private TextMeshProUGUI questionsCountText;
        [SerializeField, HideInInspector] private TextMeshProUGUI completionText;
        [SerializeField, HideInInspector] private TextMeshProUGUI masteryText;
        [SerializeField, HideInInspector] private Image completionFillImage;
        [SerializeField, HideInInspector] private Image masteryFillImage;

        private Button button;
        private int levelNumber;
        private System.Action onClickCallback;

        private void Awake()
        {
            button = GetComponent<Button>();
            
            if (button != null)
            {
                button.onClick.RemoveAllListeners();
                button.onClick.AddListener(OnButtonClicked);
                if (debugMode) Debug.Log("Button listeners initialized");
            }
            else
            {
                Debug.LogError("No Button component found on LevelButton!");
            }
        }

        public void Setup(string buttonText, int level, int questionCount, float completionRate, float masteryRate, System.Action onClick)
        {
            levelNumber = level;
            onClickCallback = onClick;

            if (levelText != null)
            {
                levelText.text = buttonText;
            }
            else
            {
                Debug.LogError("Level Text component not assigned!");
            }

            if (debugMode)
            {
                Debug.Log($"Level button {levelNumber} setup");
            }

            // Verify button is working
            if (button == null)
            {
                button = GetComponent<Button>();
                if (button != null)
                {
                    button.onClick.RemoveAllListeners();
                    button.onClick.AddListener(OnButtonClicked);
                }
            }
        }

        private void OnButtonClicked()
        {
            if (debugMode) Debug.Log($"Level {levelNumber} button clicked!");
            PlayerPrefs.SetInt("CurrentLevelNumber", levelNumber);
            PlayerPrefs.Save();
            onClickCallback?.Invoke();
        }

        private void OnDestroy()
        {
            if (button != null)
            {
                button.onClick.RemoveListener(OnButtonClicked);
            }
        }

        // Public method that can be called from the Unity Event System
        public void OnClick()
        {
            OnButtonClicked();
        }
    }
}
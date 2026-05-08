using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UI;
using TMPro;
using DG.Tweening;

[RequireComponent(typeof(Button))]
public class LoadLevel : MonoBehaviour
{
    [SerializeField] private bool debugMode = true;
    [SerializeField] private TextMeshProUGUI currentThemeText; // Reference to UI text showing current theme
    
    private const string SELECTED_THEME_KEY = "SelectedTheme";
    private const string SELECTED_TOPIC_KEY = "SelectedTopic";
    private Button button;

    private void Awake()
    {
        button = GetComponent<Button>();
        button.onClick.AddListener(OnLoadLevelClicked);
    }

    private void OnLoadLevelClicked()
    {
        // Get the current theme from the UI or a reference
        string selectedTheme = "";
        if (currentThemeText != null)
        {
            selectedTheme = currentThemeText.text;
        }
        else
        {
            selectedTheme = PlayerPrefs.GetString(SELECTED_THEME_KEY, "Default Theme");
        }

        string selectedTopic = PlayerPrefs.GetString(SELECTED_TOPIC_KEY, "");

        if (debugMode)
        {
            Debug.Log($"<color=#00ff00>Selected Topic:</color> {selectedTopic}");
            Debug.Log($"<color=#00ff00>Selected Theme:</color> {selectedTheme}");
            Debug.Log("<color=#00ff00>Saving theme and loading Level Scene...</color>");
        }

        // Save the final theme selection to PlayerPrefs
        PlayerPrefs.SetString(SELECTED_THEME_KEY, selectedTheme);
        PlayerPrefs.Save();

        // Optional: Add loading animation or transition here
        button.interactable = false; // Prevent multiple clicks

        // Add a small delay to ensure PlayerPrefs are saved and allow for any animations
        DOVirtual.DelayedCall(0.1f, () => {
            SceneManager.LoadScene("LevelScene");
        });
    }

    private void OnDestroy()
    {
        if (button != null)
        {
            button.onClick.RemoveListener(OnLoadLevelClicked);
        }
    }
}
using UnityEngine;
using UnityEngine.UI;

public class ThemeSelection : MonoBehaviour
{
    [Header("Theme Configuration")]
    [SerializeField] private string[] availableThemes;
    [SerializeField] private GameObject[] themeObjects;
    [SerializeField] private TMPro.TextMeshProUGUI themeText;

    [Header("Debug")]
    [SerializeField] private bool debugMode = true;

    private int currentThemeIndex = 0;
    private const string SELECTED_THEME_KEY = "SelectedTheme";

    private void Start()
    {
        DisableAllThemes();
    }

    private void DisableAllThemes()
    {
        foreach (GameObject obj in themeObjects)
        {
            if (obj != null)
            {
                obj.SetActive(false);
            }
        }
    }

    public void InitializeFirstTheme()
    {
        if (availableThemes == null || availableThemes.Length == 0) return;
        if (themeObjects == null || themeObjects.Length == 0) return;

        currentThemeIndex = 0;
        UpdateThemeDisplay();
        
        if (debugMode)
        {
            Debug.Log($"<color=#00ffff>Initialized first theme:</color> {availableThemes[0]}");
        }
    }

    public void NextTheme()
    {
        if (availableThemes == null || availableThemes.Length == 0) return;
        if (themeObjects == null || themeObjects.Length == 0) return;

        currentThemeIndex = (currentThemeIndex + 1) % availableThemes.Length;
        UpdateThemeDisplay();
    }

    public void PreviousTheme()
    {
        if (availableThemes == null || availableThemes.Length == 0) return;
        if (themeObjects == null || themeObjects.Length == 0) return;

        currentThemeIndex--;
        if (currentThemeIndex < 0) currentThemeIndex = availableThemes.Length - 1;
        UpdateThemeDisplay();
    }

    private void UpdateThemeDisplay()
    {
        // Update theme name text
        string currentTheme = availableThemes[currentThemeIndex];
        if (themeText != null)
        {
            themeText.text = currentTheme;
        }

        // Save current theme
        PlayerPrefs.SetString(SELECTED_THEME_KEY, currentTheme);
        PlayerPrefs.Save();

        // Update GameObjects visibility
        DisableAllThemes();
        if (currentThemeIndex < themeObjects.Length && themeObjects[currentThemeIndex] != null)
        {
            themeObjects[currentThemeIndex].SetActive(true);
            
            if (debugMode)
            {
                Debug.Log($"<color=#00ffff>Activated theme object for:</color> {currentTheme}");
            }
        }
        else if (debugMode)
        {
            Debug.LogWarning($"Theme object missing for index: {currentThemeIndex}");
        }
    }

    private void OnValidate()
    {
        if (themeObjects != null && availableThemes != null && 
            themeObjects.Length != availableThemes.Length)
        {
            Debug.LogWarning("Theme objects array length does not match available themes array length!");
        }
    }
}
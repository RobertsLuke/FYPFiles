using UnityEngine;
using UnityEngine.UI;

public class GameSceneThemeManager : MonoBehaviour 
{
    [Header("Theme Configuration")]
    [SerializeField] private ThemeData[] availableThemes;
    
    [Header("Scene References")]
    [SerializeField] private GameObject chuModelParent;
    [SerializeField] private Image backgroundImage;
    
    [Header("Debug")]
    [SerializeField] private bool debugMode = true;

    private GameObject currentChuModel;
    private const string SELECTED_THEME_KEY = "SelectedTheme";

    private void Awake()
    {
        ValidateReferences();
    }

    private void Start()
    {
        if (availableThemes == null || availableThemes.Length == 0)
        {
            Debug.LogError("No themes assigned to GameSceneThemeManager!");
            return;
        }

        string selectedThemeName = PlayerPrefs.GetString(SELECTED_THEME_KEY, availableThemes[0].themeName);
        
        if (debugMode)
            Debug.Log($"<color=#00ff00>Loading game scene theme:</color> {selectedThemeName}");

        ApplyThemeByName(selectedThemeName);
    }

    private void ValidateReferences()
    {
        if (chuModelParent == null)
            Debug.LogError("ChuModel parent is missing!");
        if (backgroundImage == null)
            Debug.LogError("Background Image reference is missing!");
    }

    private void ClearCurrentThemeObjects()
    {
        if (currentChuModel != null)
            Destroy(currentChuModel);
    }

    public void ApplyThemeByName(string themeName)
    {
        // Find the theme with matching name
        ThemeData selectedTheme = null;
        foreach (var theme in availableThemes)
        {
            if (theme.themeName.Equals(themeName, System.StringComparison.OrdinalIgnoreCase))
            {
                selectedTheme = theme;
                break;
            }
        }

        // If no matching theme found, use the first available theme
        if (selectedTheme == null)
        {
            Debug.LogWarning($"Theme '{themeName}' not found, using first available theme");
            selectedTheme = availableThemes[0];
        }

        if (debugMode)
            Debug.Log($"<color=#00ff00>Applying game scene theme:</color> {selectedTheme.themeName}");

        // Clear existing theme objects
        ClearCurrentThemeObjects();
        
        // Apply Chu Model
        if (selectedTheme.gameSceneChuPrefab != null && chuModelParent != null)
        {
            currentChuModel = Instantiate(selectedTheme.gameSceneChuPrefab, 
                chuModelParent.transform);
            
            if (debugMode)
                Debug.Log($"Instantiated Game Scene Chu model under {chuModelParent.name}");
        }
        
        // Apply Background Image
        if (backgroundImage != null && selectedTheme.gameSceneBackgroundImage != null)
        {
            backgroundImage.sprite = selectedTheme.gameSceneBackgroundImage;
            
            if (debugMode)
                Debug.Log($"Applied background image: {selectedTheme.gameSceneBackgroundImage.name}");
        }
    }
}
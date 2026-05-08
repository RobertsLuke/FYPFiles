using UnityEngine;
using UnityEngine.UI;
using Firebase.Firestore;
using System.Threading.Tasks;
using System.Collections.Generic;
using YVTC.SceneManagement;

public class LevelSceneManager : MonoBehaviour 
{
    [Header("Themes")]
    [SerializeField] private ThemeData[] availableThemes;
    
    [Header("Level Map Objects")]
    [SerializeField] private GameObject[] mapImageObjects = new GameObject[6];
    [SerializeField] private GameObject[] overlayImageObjects = new GameObject[6];
    
    [Header("Parent Objects")]
    [SerializeField] private GameObject themeAssetsParent;
    [SerializeField] private GameObject particleSystemsParent;
    [SerializeField] private GameObject levelMapUnderlayParent;
    [SerializeField] private GameObject chuModelManagerParent;
    
    [Header("Debug")]
    [SerializeField] private bool debugMode = true;

    private Image[] mapImages = new Image[6];
    private Image[] overlayImages = new Image[6];
    private FirebaseFirestore db;
    private const string SELECTED_THEME_KEY = "SelectedTheme";
    private const string SELECTED_SUBTOPICS_KEY = "SelectedSubtopics";

    // Track currently instantiated theme objects
    private GameObject currentThemeAssets;
    private GameObject currentParticleSystems;
    private GameObject currentUnderlay;
    private GameObject currentChuModel;

    [System.Serializable]
    private class SubtopicPath
    {
        public string categoryId;
        public string subjectId;
        public string topicId;
        public string subtopicId;
    }

    [System.Serializable]
    private class SerializableList<T>
    {
        public List<T> items = new List<T>();
    }

    private void Awake()
    {
        db = FirebaseFirestore.DefaultInstance;
        ValidateParentObjects();
        
        for (int i = 0; i < 6; i++)
        {
            if (mapImageObjects[i] != null)
                mapImages[i] = mapImageObjects[i].GetComponent<Image>();
            
            if (overlayImageObjects[i] != null)
                overlayImages[i] = overlayImageObjects[i].GetComponent<Image>();
        }
    }

    private async void Start()
    {
        if (availableThemes == null || availableThemes.Length == 0)
        {
            Debug.LogError("No themes assigned to LevelSceneManager!");
            return;
        }

        string selectedThemeName = PlayerPrefs.GetString(SELECTED_THEME_KEY, availableThemes[0].themeName);
        
        if (debugMode)
            Debug.Log($"<color=#00ff00>Loading theme:</color> {selectedThemeName}");

        ApplyThemeByName(selectedThemeName);

        await LoadQuestionsForAllSelectedSubtopics();
    }

    private void ValidateParentObjects()
    {
        if (themeAssetsParent == null)
            Debug.LogError("ThemeAssets parent is missing!");
        if (particleSystemsParent == null)
            Debug.LogError("ParticleSystems parent is missing!");
        if (levelMapUnderlayParent == null)
            Debug.LogError("LevelMapUnderlay parent is missing!");
        if (chuModelManagerParent == null)
            Debug.LogError("ChuModelManager parent is missing!");
    }

    private void ClearCurrentThemeObjects()
    {
        if (currentThemeAssets != null) Destroy(currentThemeAssets);
        if (currentParticleSystems != null) Destroy(currentParticleSystems);
        if (currentUnderlay != null) Destroy(currentUnderlay);
        if (currentChuModel != null) Destroy(currentChuModel);
    }

    private void ApplyThemeByName(string themeName)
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
            Debug.Log($"<color=#00ff00>Applying theme:</color> {selectedTheme.themeName}");

        // Clear existing theme objects
        ClearCurrentThemeObjects();
        
        // Instantiate new theme objects
        if (selectedTheme.themeAssetsPrefab != null && themeAssetsParent != null)
        {
            currentThemeAssets = Instantiate(selectedTheme.themeAssetsPrefab, 
                themeAssetsParent.transform);
            
            if (debugMode)
                Debug.Log($"Instantiated theme assets under {themeAssetsParent.name}");
        }
        
        if (selectedTheme.particleSystemsPrefab != null && particleSystemsParent != null)
        {
            currentParticleSystems = Instantiate(selectedTheme.particleSystemsPrefab, 
                particleSystemsParent.transform);
            
            if (debugMode)
                Debug.Log($"Instantiated particle systems under {particleSystemsParent.name}");
        }
        
        if (selectedTheme.underlayPrefab != null && levelMapUnderlayParent != null)
        {
            currentUnderlay = Instantiate(selectedTheme.underlayPrefab, 
                levelMapUnderlayParent.transform);
            
            if (debugMode)
                Debug.Log($"Instantiated underlay under {levelMapUnderlayParent.name}");
        }
        
        if (selectedTheme.chuPrefab != null && chuModelManagerParent != null)
        {
            currentChuModel = Instantiate(selectedTheme.chuPrefab, 
                chuModelManagerParent.transform);
            
            if (debugMode)
                Debug.Log($"Instantiated Chu model under {chuModelManagerParent.name}");
        }

        // Initialize the LevelSceneDataManager with the selected theme
        var dataManager = FindObjectOfType<LevelSceneDataManager>();
        if (dataManager != null)
        {
            // Ensure the theme is properly loaded in the Resources folder
            string themePath = $"Themes/{themeName}ThemeData";
            ThemeData themeData = Resources.Load<ThemeData>(themePath);
            
            if (themeData != null && themeData.buttonPositions != null && themeData.buttonPositions.Count > 0)
            {
                if (debugMode)
                    Debug.Log($"Theme loaded with {themeData.buttonPositions.Count} button positions");
            }
            else
            {
                Debug.LogError($"Failed to load theme data or button positions from Resources: {themePath}");
            }
        }

        // Apply map images
        for (int i = 0; i < mapImages.Length; i++)
        {
            if (mapImages[i] != null && selectedTheme.mapImages[i] != null)
            {
                if (debugMode)
                    Debug.Log($"Setting map slot {i} to sprite: {selectedTheme.mapImages[i].name}");
                
                mapImages[i].sprite = selectedTheme.mapImages[i];
            }
            else
            {
                Debug.LogWarning($"Missing reference for map slot {i}");
            }
        }

        // First, disable all overlay objects
        for (int i = 0; i < overlayImages.Length; i++)
        {
            if (overlayImages[i] != null)
            {
                overlayImages[i].gameObject.SetActive(false);
            }
        }

        // Apply overlay images based on slot index
        foreach (var overlay in selectedTheme.overlayImages)
        {
            int slotIndex = overlay.slotIndex;
            if (slotIndex >= 0 && slotIndex < overlayImages.Length && 
                overlayImages[slotIndex] != null && overlay.sprite != null)
            {
                if (debugMode)
                    Debug.Log($"Setting overlay slot {slotIndex} to sprite: {overlay.sprite.name}");
                
                overlayImages[slotIndex].sprite = overlay.sprite;
                overlayImages[slotIndex].gameObject.SetActive(true);
            }
        }
    }

    private async Task LoadQuestionsForAllSelectedSubtopics()
    {
        string subtopicsJson = PlayerPrefs.GetString(SELECTED_SUBTOPICS_KEY, "");
        if (string.IsNullOrEmpty(subtopicsJson))
        {
            Debug.LogWarning("No subtopics selected!");
            return;
        }

        Debug.Log($"<color=#ffff00>Loading saved subtopics data:</color> {subtopicsJson}");

        SerializableList<SubtopicPath> wrapper = JsonUtility.FromJson<SerializableList<SubtopicPath>>(subtopicsJson);
        if (wrapper == null || wrapper.items == null)
        {
            Debug.LogError("Failed to deserialize subtopics data!");
            return;
        }

        List<SubtopicPath> selectedSubtopics = wrapper.items;
        Debug.Log($"<color=#ffff00>Loading questions for {selectedSubtopics.Count} subtopics:</color>");

        foreach (var subtopic in selectedSubtopics)
        {
            try
            {
                Debug.Log($"\n<color=#ffff00>Loading questions for subtopic path:</color>");
                Debug.Log($"Category: {subtopic.categoryId}");
                Debug.Log($"Subject: {subtopic.subjectId}");
                Debug.Log($"Topic: {subtopic.topicId}");
                Debug.Log($"Subtopic: {subtopic.subtopicId}");

                var questionsSnapshot = await db.Collection("categories")
                    .Document(subtopic.categoryId)
                    .Collection("subjects")
                    .Document(subtopic.subjectId)
                    .Collection("topics")
                    .Document(subtopic.topicId)
                    .Collection("subtopics")
                    .Document(subtopic.subtopicId)
                    .Collection("questions")
                    .GetSnapshotAsync();

                Debug.Log($"<color=#00ffff>Found {questionsSnapshot.Count} questions in this subtopic:</color>");
                foreach (DocumentSnapshot doc in questionsSnapshot.Documents)
                {
                    Debug.Log($"<color=#00ff00>Question ID:</color> {doc.Id}");
                    Debug.Log($"Question: {doc.GetValue<string>("questionText")}");
                    Debug.Log($"Answer: {doc.GetValue<string>("correctAnswer")}");
                    Debug.Log("-------------------");
                }
            }
            catch (System.Exception e)
            {
                Debug.LogError($"Error loading questions for subtopic {subtopic.subtopicId}: {e.Message}");
            }
        }
    }

    public void SaveThemeSelection(string themeName)
    {
        PlayerPrefs.SetString(SELECTED_THEME_KEY, themeName);
        PlayerPrefs.Save();
        ApplyThemeByName(themeName);
    }

#if UNITY_EDITOR
    private void OnValidate()
    {
        // Ensure arrays have exactly 6 slots
        if (mapImageObjects == null || mapImageObjects.Length != 6)
        {
            System.Array.Resize(ref mapImageObjects, 6);
        }
        if (overlayImageObjects == null || overlayImageObjects.Length != 6)
        {
            System.Array.Resize(ref overlayImageObjects, 6);
        }
    }
#endif
}
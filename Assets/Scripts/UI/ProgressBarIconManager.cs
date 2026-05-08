using UnityEngine;
using UnityEngine.UI;
using DG.Tweening;
using System.Collections.Generic;
using System.Linq;
using TMPro;

public class ProgressBarIconManager : MonoBehaviour
{
    private static ProgressBarIconManager _instance;
    public static ProgressBarIconManager Instance
    {
        get
        {
            if (_instance == null)
            {
                _instance = FindObjectOfType<ProgressBarIconManager>();
                if (_instance == null)
                {
                    Debug.LogError("No ProgressBarIconManager found in scene!");
                }
            }
            return _instance;
        }
    }
    
    [Header("UI Components")]
    [SerializeField] private Image[] progressImages = new Image[5];
    [SerializeField] private Sprite[] iconSprites = new Sprite[5];
    [SerializeField] private GrowImageWidth[] connectionLines = new GrowImageWidth[4];
    private TextMeshProUGUI[] numberTexts;
    
    [Header("Animation Settings")]
    [SerializeField] private float transitionDuration = 0.5f;
    [SerializeField] private float scaleDownTarget = 0.5f;
    [SerializeField] private float overshootScale = 1.2f;
    [SerializeField] private Ease easeType = Ease.OutBack;
    [SerializeField] private float delayBetweenIcons = 0.2f;
    
    private Vector3[] originalScales;
    private Sequence currentAnimation;
    private bool isAnimating = false;
    private int[] currentValues = new int[5];

    private void Awake()
    {
        if (_instance != null && _instance != this)
        {
            Debug.LogWarning($"Destroying duplicate ProgressBarIconManager on {gameObject.name}. Original instance on {_instance.gameObject.name}");
            Destroy(gameObject);
            return;
        }

        _instance = this;
        DontDestroyOnLoad(gameObject);
        Debug.Log($"ProgressBarIconManager initialized on {gameObject.name} (Instance ID: {gameObject.GetInstanceID()})");
        
        ValidateComponents();
        SetupComponents();
    }

    private void Start()
    {
        // Additional check in Start to catch any late duplicates
        var managers = FindObjectsOfType<ProgressBarIconManager>();
        if (managers.Length > 1)
        {
            Debug.LogError($"Found {managers.Length} ProgressBarIconManagers in scene!");
            foreach (var manager in managers)
            {
                Debug.Log($"Found manager on {manager.gameObject.name} (Instance ID: {manager.gameObject.GetInstanceID()})");
                if (manager != this)
                {
                    Destroy(manager.gameObject);
                }
            }
        }
    }

    private void ValidateComponents()
    {
        if (progressImages.Length != 5)
        {
            Debug.LogError($"ProgressImages array must be exactly 5 elements. Current: {progressImages.Length}");
        }

        if (iconSprites.Length != 5)
        {
            Debug.LogError($"IconSprites array must be exactly 5 elements. Current: {iconSprites.Length}");
        }

        if (connectionLines.Length != 4)
        {
            Debug.LogError($"ConnectionLines array must be exactly 4 elements. Current: {connectionLines.Length}");
        }

        // Check for null components
        for (int i = 0; i < progressImages.Length; i++)
        {
            if (progressImages[i] == null)
            {
                Debug.LogError($"Progress Image {i} is not assigned in the inspector!");
            }
        }
    }

    private void SetupComponents()
    {
        originalScales = new Vector3[progressImages.Length];
        numberTexts = new TextMeshProUGUI[progressImages.Length];
        
        for (int i = 0; i < progressImages.Length; i++)
        {
            if (progressImages[i] != null)
            {
                originalScales[i] = progressImages[i].rectTransform.localScale;
                numberTexts[i] = progressImages[i].GetComponentInChildren<TextMeshProUGUI>();
                if (numberTexts[i] != null)
                {
                    currentValues[i] = 0;
                    numberTexts[i].text = "0";
                }
                Debug.Log($"Setup image {i} on {gameObject.name}: Scale={originalScales[i]}, Initial value=0");
            }
        }

        // Reset connection lines
        foreach (var line in connectionLines)
        {
            if (line != null)
            {
                line.Reset();
            }
        }
    }

    public void UpdateProgressBar(int[] ratings)
    {
        // Check if this is the correct instance
        if (this != Instance)
        {
            Debug.LogError($"UpdateProgressBar called on non-primary instance! This: {gameObject.name}, Primary: {Instance.gameObject.name}");
            return;
        }

        Debug.Log($"UpdateProgressBar called with ratings: [{string.Join(", ", ratings)}]");
        
        if (ratings == null || ratings.Length == 0)
        {
            Debug.LogWarning("No ratings provided to update progress bar");
            return;
        }

        // Kill any existing animation
        if (currentAnimation != null && currentAnimation.IsPlaying())
        {
            currentAnimation.Kill();
        }

        // Create main sequence
        currentAnimation = DOTween.Sequence();
        
        // Calculate how many icons we need to update
        int updateCount = Mathf.Min(ratings.Length, progressImages.Length);
        Debug.Log($"Updating {updateCount} icons");
        
        // Update each icon
        for (int i = 0; i < updateCount; i++)
        {
            int targetValue = ratings[i];
            int imageIndex = progressImages.Length - updateCount + i;
            
            Debug.Log($"Processing rating {targetValue} for image {imageIndex}");
            
            if (targetValue != currentValues[imageIndex])
            {
                if (i > 0)
                {
                    currentAnimation.AppendInterval(delayBetweenIcons);
                }
                
                Sequence iconSequence = CreateIconChangeSequence(imageIndex, targetValue);
                currentAnimation.Append(iconSequence);
            }
        }

        currentAnimation.OnComplete(() => {
            Debug.Log("Animation sequence completed");
            isAnimating = false;
            CheckForConsecutiveFives();
        });

        isAnimating = true;
        currentAnimation.Play();
    }

    private Sequence CreateIconChangeSequence(int imageIndex, int newValue)
    {
        Debug.Log($"Creating icon change sequence for index {imageIndex} to value {newValue}");
        Sequence sequence = DOTween.Sequence();
        RectTransform rectTransform = progressImages[imageIndex].rectTransform;
        Vector3 originalScale = originalScales[imageIndex];
        
        // Scale down
        sequence.Append(rectTransform.DOScale(originalScale * scaleDownTarget, transitionDuration * 0.4f)
            .SetEase(Ease.InBack));
        
        // Change sprite and number at smallest point
        sequence.AppendCallback(() => {
            Debug.Log($"Changing icon {imageIndex} to value {newValue}");
            progressImages[imageIndex].sprite = iconSprites[newValue - 1]; // Arrays are 0-based
            
            if (numberTexts[imageIndex] != null)
            {
                numberTexts[imageIndex].text = newValue.ToString();
                currentValues[imageIndex] = newValue;
                Debug.Log($"Icon {imageIndex} new value: {newValue}");
            }
        });
        
        // Scale up with overshoot
        sequence.Append(rectTransform.DOScale(originalScale * overshootScale, transitionDuration * 0.3f)
            .SetEase(Ease.OutQuad));
        
        // Return to original scale
        sequence.Append(rectTransform.DOScale(originalScale, transitionDuration * 0.3f)
            .SetEase(easeType));
        
        return sequence;
    }

    private void CheckForConsecutiveFives()
    {
        // Reset all connection lines first
        foreach (var line in connectionLines)
        {
            if (line != null)
            {
                line.Reset();
            }
        }

        // Check for consecutive 5's and trigger connection lines
        for (int i = 0; i < currentValues.Length - 1; i++)
        {
            if (currentValues[i] == 5 && currentValues[i + 1] == 5)
            {
                Debug.Log($"Found consecutive 5s at indices {i} and {i+1}");
                if (connectionLines[i] != null)
                {
                    connectionLines[i].StartGrowth();
                }
            }
        }
    }

    private void OnDestroy()
    {
        if (currentAnimation != null)
        {
            currentAnimation.Kill();
        }

        if (_instance == this)
        {
            _instance = null;
        }
    }
}
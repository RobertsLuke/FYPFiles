using UnityEngine;
using UnityEngine.UI;
using TMPro;
using System;

public class RatingSystem : MonoBehaviour
{
    [Header("Button References")]
    [SerializeField] private Button[] ratingButtons;

    [Header("Visual Settings")]
    [SerializeField] private Sprite[] ratingSprites; // Optional different sprites for each difficulty level

    // Event that other scripts can subscribe to
    public event Action<int> OnRatingSelected;

    // Cached references
    private Image[] buttonImages;
    private TextMeshProUGUI[] buttonTexts;

    private void Start()
    {
        InitializeComponents();
        InitializeButtons();
    }

    private void InitializeComponents()
    {
        // Validate buttons array
        if (ratingButtons == null || ratingButtons.Length != 5)
        {
            Debug.LogError("Rating system requires exactly 5 buttons!");
            return;
        }

        // Get components from buttons
        buttonImages = new Image[5];
        buttonTexts = new TextMeshProUGUI[5];

        for (int i = 0; i < ratingButtons.Length; i++)
        {
            if (ratingButtons[i] != null)
            {
                buttonImages[i] = ratingButtons[i].GetComponent<Image>();
                buttonTexts[i] = ratingButtons[i].GetComponentInChildren<TextMeshProUGUI>();

                if (buttonImages[i] == null)
                    Debug.LogError($"Button {i + 1} is missing Image component!");
                if (buttonTexts[i] == null)
                    Debug.LogError($"Button {i + 1} is missing TextMeshProUGUI component!");
            }
            else
            {
                Debug.LogError($"Button {i + 1} reference is missing!");
            }
        }
    }

    private void InitializeButtons()
    {
        // Setup each button
        for (int i = 0; i < ratingButtons.Length; i++)
        {
            int rating = i + 1; // Convert to 1-based index for ratings

            // Set button text
            if (buttonTexts[i] != null)
            {
                buttonTexts[i].text = rating.ToString();
            }

            // Set button sprite if provided
            if (ratingSprites != null && ratingSprites.Length > i && buttonImages[i] != null)
            {
                buttonImages[i].sprite = ratingSprites[i];
            }

            // Add click listener
            int capturedRating = rating; // Capture for lambda
            ratingButtons[i].onClick.RemoveAllListeners(); // Clear any existing listeners
            ratingButtons[i].onClick.AddListener(() => OnRatingButtonClicked(capturedRating));

            Debug.Log($"Initialized rating button {rating}");
        }
    }

private void OnRatingButtonClicked(int rating)
{
    Debug.Log($"\n=== Rating Button Clicked ===");
    Debug.Log($"Button pressed: {rating} out of 5");
    Debug.Log("Invoking OnRatingSelected event...");
    OnRatingSelected?.Invoke(rating);
    Debug.Log("Rating event completed");
}

    private void OnDestroy()
    {
        // Clean up listeners
        foreach (var button in ratingButtons)
        {
            if (button != null)
            {
                button.onClick.RemoveAllListeners();
            }
        }
    }
}
using UnityEngine;
using UnityEngine.UI;
using UnityEngine.EventSystems;
using DG.Tweening;
using TMPro;

public class RatingButtonsAnimation : MonoBehaviour
{
    [Header("Animation Settings")]
    [SerializeField] private float delayBetweenButtons = 0.1f;
    [SerializeField] private float animationDuration = 0.5f;
    [SerializeField] private float overshootScale = 1.2f;
    [SerializeField] private Ease easeType = Ease.OutBack;

    [Header("UI Components")]
    [SerializeField] private Button[] ratingButtons;
    [SerializeField] private TextMeshProUGUI[] ratingTexts;
    [SerializeField] private Image[] buttonImages;
    
    [Header("Visual Feedback")]
    [SerializeField] private Color defaultColor = Color.white;
    [SerializeField] private Color highlightColor = new Color(0.4f, 0.8f, 1f);
    [SerializeField] private Color selectedColor = new Color(0.2f, 0.6f, 1f);

    private Vector3[] originalScales;
    private Sequence animationSequence;
    private int selectedRating = -1;

    private void Awake()
    {
        InitializeComponents();
    }

    private void InitializeComponents()
    {
        // Cache components if not already assigned
        if (ratingButtons == null || ratingButtons.Length == 0)
        {
            ratingButtons = GetComponentsInChildren<Button>(true);
        }

        if (ratingTexts == null || ratingTexts.Length == 0)
        {
            ratingTexts = new TextMeshProUGUI[ratingButtons.Length];
            for (int i = 0; i < ratingButtons.Length; i++)
            {
                ratingTexts[i] = ratingButtons[i].GetComponentInChildren<TextMeshProUGUI>();
            }
        }

        if (buttonImages == null || buttonImages.Length == 0)
        {
            buttonImages = new Image[ratingButtons.Length];
            for (int i = 0; i < ratingButtons.Length; i++)
            {
                buttonImages[i] = ratingButtons[i].GetComponent<Image>();
            }
        }

        // Initialize scales and setup buttons
        originalScales = new Vector3[ratingButtons.Length];
        for (int i = 0; i < ratingButtons.Length; i++)
        {
            originalScales[i] = ratingButtons[i].transform.localScale;
            ratingButtons[i].transform.localScale = Vector3.zero;

            // Setup hover events
            int index = i;
            var button = ratingButtons[i];
            var eventTrigger = button.gameObject.GetComponent<EventTrigger>();
            
            if (eventTrigger == null)
            {
                eventTrigger = button.gameObject.AddComponent<EventTrigger>();
            }

            // Clear existing triggers
            eventTrigger.triggers.Clear();

            // Add pointer enter trigger
            EventTrigger.Entry enterEntry = new EventTrigger.Entry();
            enterEntry.eventID = EventTriggerType.PointerEnter;
            enterEntry.callback.AddListener((data) => OnButtonHover(index));
            eventTrigger.triggers.Add(enterEntry);

            // Add pointer exit trigger
            EventTrigger.Entry exitEntry = new EventTrigger.Entry();
            exitEntry.eventID = EventTriggerType.PointerExit;
            exitEntry.callback.AddListener((data) => OnButtonUnhover(index));
            eventTrigger.triggers.Add(exitEntry);
            
            // Clear and set up click listener
            button.onClick.RemoveAllListeners();
            int ratingValue = i + 1; // Ratings are 1-based
            button.onClick.AddListener(() => {
                Debug.Log($"Rating button clicked: {ratingValue}");
                OnRatingSelected(ratingValue);
            });
            
            // Reset colors
            if (buttonImages[i] != null)
            {
                buttonImages[i].color = defaultColor;
            }
        }
    }

    private void OnEnable()
    {
        selectedRating = -1;
        AnimateButtonsIn();
    }

    private void AnimateButtonsIn()
    {
        // Kill any existing animation
        if (animationSequence != null && animationSequence.IsPlaying())
        {
            animationSequence.Kill();
        }

        animationSequence = DOTween.Sequence();

        for (int i = 0; i < ratingButtons.Length; i++)
        {
            RectTransform rectTransform = ratingButtons[i].GetComponent<RectTransform>();
            
            // Scale up with overshoot
            Sequence buttonSequence = DOTween.Sequence();
            buttonSequence.Append(rectTransform.DOScale(originalScales[i] * overshootScale, animationDuration * 0.6f)
                .SetEase(Ease.OutQuad));
            
            // Scale back to original
            buttonSequence.Append(rectTransform.DOScale(originalScales[i], animationDuration * 0.4f)
                .SetEase(easeType));

            animationSequence.Insert(i * delayBetweenButtons, buttonSequence);
        }

        animationSequence.Play();
    }

    public void OnRatingSelected(int rating)
    {
        if (rating < 1 || rating > ratingButtons.Length) return;

        selectedRating = rating;
        
        // Update visual feedback
        for (int i = 0; i < buttonImages.Length; i++)
        {
            if (buttonImages[i] != null)
            {
                buttonImages[i].color = (i < rating) ? selectedColor : defaultColor;
            }
        }

        // Animate selected button
        RectTransform rectTransform = ratingButtons[rating - 1].GetComponent<RectTransform>();
        Sequence selectionSequence = DOTween.Sequence();
        
        // Quick pulse animation
        selectionSequence.Append(rectTransform.DOScale(originalScales[rating - 1] * 1.1f, 0.1f));
        selectionSequence.Append(rectTransform.DOScale(originalScales[rating - 1], 0.1f));
        
        selectionSequence.Play();
    }

    private void OnButtonHover(int index)
    {
        if (selectedRating != -1) return;

        // Only highlight the hovered button
        if (buttonImages[index] != null)
        {
            buttonImages[index].color = highlightColor;
        }
    }

    private void OnButtonUnhover(int index)
    {
        if (selectedRating != -1) return;

        for (int i = 0; i < buttonImages.Length; i++)
        {
            if (buttonImages[i] != null)
            {
                buttonImages[i].color = defaultColor;
            }
        }
    }

    private void OnDisable()
    {
        if (animationSequence != null)
        {
            animationSequence.Kill();
        }

        // Reset scales and colors
        for (int i = 0; i < ratingButtons.Length; i++)
        {
            ratingButtons[i].transform.localScale = Vector3.zero;
            if (buttonImages[i] != null)
            {
                buttonImages[i].color = defaultColor;
            }
        }

        selectedRating = -1;
    }

    private void OnDestroy()
    {
        if (animationSequence != null)
        {
            animationSequence.Kill();
        }

        // Clean up event listeners
        foreach (var button in ratingButtons)
        {
            if (button != null)
            {
                button.onClick.RemoveAllListeners();
                var eventTrigger = button.GetComponent<EventTrigger>();
                if (eventTrigger != null)
                {
                    eventTrigger.triggers.Clear();
                }
            }
        }
    }
}
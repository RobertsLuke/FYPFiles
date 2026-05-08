using UnityEngine;
using TMPro;
using UnityEngine.UI;

public class TextScroller : MonoBehaviour
{
    private TextMeshProUGUI textComponent;
    private RectTransform textRectTransform;
    private RectMask2D mask;
    private float textWidth;
    private float maskWidth;
    private float scrollPosition = 0f;
    private float scrollSpeed = 100f;  // Pixels per second
    private float pauseTime = 1.5f;    // Time to pause at start/end
    private float currentPauseTime = 0f;
    private bool needsScrolling = false;
    private bool isPaused = true;

    void Start()
    {
        // Get components
        textComponent = GetComponent<TextMeshProUGUI>();
        textRectTransform = GetComponent<RectTransform>();
        mask = GetComponent<RectMask2D>();

        // Add mask if it doesn't exist
        if (mask == null)
        {
            mask = gameObject.AddComponent<RectMask2D>();
        }

        // Get the mask width from our own RectTransform
        maskWidth = textRectTransform.rect.width;

        // Force text to update its layout
        textComponent.ForceMeshUpdate();
        textWidth = textComponent.preferredWidth;

        // Check if we need scrolling
        needsScrolling = textWidth > maskWidth;

        // If we need scrolling, set the text to start position
        if (needsScrolling)
        {
            ResetPosition();
        }
        else
        {
            // Center the text if it doesn't need scrolling
            textComponent.alignment = TextAlignmentOptions.Center;
        }

        // Make sure text can overflow
        textComponent.enableWordWrapping = false;
    }

    void Update()
    {
        if (!needsScrolling) return;

        if (isPaused)
        {
            currentPauseTime += Time.deltaTime;
            if (currentPauseTime >= pauseTime)
            {
                isPaused = false;
                currentPauseTime = 0f;
            }
            return;
        }

        // Update scroll position
        scrollPosition += scrollSpeed * Time.deltaTime;
        
        // Move the text using margin offset instead of position
        textComponent.margin = new Vector4(-scrollPosition, 0, 0, 0);

        // Check if we've scrolled the full text
        if (scrollPosition >= textWidth)
        {
            ResetPosition();
            isPaused = true;
        }
    }

    private void ResetPosition()
    {
        scrollPosition = 0;
        textComponent.margin = new Vector4(0, 0, 0, 0);
    }

    // Public method to refresh text (call this if text content changes)
    public void RefreshText()
    {
        textComponent.ForceMeshUpdate();
        textWidth = textComponent.preferredWidth;
        maskWidth = textRectTransform.rect.width;
        needsScrolling = textWidth > maskWidth;
        ResetPosition();
        isPaused = true;
        currentPauseTime = 0f;
    }

    // Optional: Public methods to control scrolling behavior
    public void SetScrollSpeed(float speed)
    {
        scrollSpeed = speed;
    }

    public void SetPauseTime(float time)
    {
        pauseTime = time;
    }
}
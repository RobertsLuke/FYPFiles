using UnityEngine;
using UnityEngine.UI;
using DG.Tweening;

public class TextFeedback : MonoBehaviour
{
    [Header("Image Arrays")]
    [SerializeField] private Sprite[] correctImages;
    [SerializeField] private Sprite[] incorrectImages;

    [Header("Spawn Settings")]
    [SerializeField] private Transform feedbackHolder;
    [SerializeField] private Vector2 spawnOffset = new Vector2(0, 50f);

    [Header("Animation Settings")]
    [SerializeField] private float fadeInDuration = 0.8f;
    [SerializeField] private float holdDuration = 1f;
    [SerializeField] private float fadeOutDuration = 0.4f; // Made faster
    [SerializeField] private float scaleMultiplier = 1.1f;
    [SerializeField] private float overshootScale = 1.2f;  // Added for overshoot
    [SerializeField] private Ease fadeInEase = Ease.InOutSine;
    [SerializeField] private Ease fadeOutEase = Ease.InSine; // Changed to InSine for quicker fade
    [SerializeField] private Ease scaleEase = Ease.OutQuint;
    [SerializeField] private Ease overshootEase = Ease.OutBack; // Added for overshoot effect

    private void CreateFeedbackImage(bool isCorrect)
    {
        GameObject feedbackObj = new GameObject("FeedbackImage");
        feedbackObj.transform.SetParent(feedbackHolder);
        
        Image feedbackImage = feedbackObj.AddComponent<Image>();
        
        // Select random sprite
        Sprite[] sourceArray = isCorrect ? correctImages : incorrectImages;
        feedbackImage.sprite = sourceArray[Random.Range(0, sourceArray.Length)];
        
        RectTransform rectTransform = feedbackImage.GetComponent<RectTransform>();
        rectTransform.localPosition = Vector3.zero + (Vector3)spawnOffset;
        rectTransform.localScale = Vector3.one * 0.95f;
        feedbackImage.color = new Color(1f, 1f, 1f, 0f);

        Sequence sequence = DOTween.Sequence();

        // Fade in with gentle scale
        sequence.Append(feedbackImage.DOFade(1f, fadeInDuration)
            .SetEase(fadeInEase));
        sequence.Join(rectTransform.DOScale(Vector3.one * scaleMultiplier, fadeInDuration)
            .SetEase(scaleEase));

        // Hold
        sequence.AppendInterval(holdDuration);

        // Quick overshoot scale up while starting to fade
        sequence.Append(rectTransform.DOScale(Vector3.one * overshootScale, fadeOutDuration * 0.4f)
            .SetEase(overshootEase));
        sequence.Join(feedbackImage.DOFade(0.7f, fadeOutDuration * 0.4f));

        // Quick scale down to zero while completing fade
        sequence.Append(rectTransform.DOScale(Vector3.zero, fadeOutDuration * 0.6f)
            .SetEase(Ease.InBack));
        sequence.Join(feedbackImage.DOFade(0f, fadeOutDuration * 0.6f)
            .SetEase(fadeOutEase));

        sequence.OnComplete(() => {
            Destroy(feedbackObj);
        });
    }

    public void ShowCorrectFeedback()
    {
        if (correctImages == null || correctImages.Length == 0)
        {
            Debug.LogWarning("No correct feedback images assigned!");
            return;
        }
        CreateFeedbackImage(true);
    }

    public void ShowIncorrectFeedback()
    {
        if (incorrectImages == null || incorrectImages.Length == 0)
        {
            Debug.LogWarning("No incorrect feedback images assigned!");
            return;
        }
        CreateFeedbackImage(false);
    }

    private void OnDestroy()
    {
        DOTween.Kill(feedbackHolder);
    }
}
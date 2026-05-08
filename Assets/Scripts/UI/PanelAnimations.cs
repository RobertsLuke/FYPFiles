using UnityEngine;
using DG.Tweening;
using UnityEngine.UI;

public class PanelAnimations : MonoBehaviour
{
    [Header("Animation Settings")]
    [SerializeField] private float animationDuration = 0.5f;
    [SerializeField] private float overshootAmount = 0.2f; // How much to overshoot (20% = 0.2)
    [SerializeField] private Ease easeType = Ease.OutBack;
    
    [Header("Starting Position")]
    [SerializeField] private StartPosition startPosition = StartPosition.Right;
    [SerializeField] private float offsetDistance = 100f; // How far off screen the panel starts
    
    private RectTransform rectTransform;
    private Vector2 onScreenPosition;
    private Vector2 offScreenPosition;
    private Vector2 overshootPosition;
    
    private bool isAnimating = false;
    
    public enum StartPosition
    {
        Left,
        Right,
        Top,
        Bottom,
        Scale
    }

    private void Awake()
    {
        rectTransform = GetComponent<RectTransform>();
        onScreenPosition = rectTransform.anchoredPosition;

        
        // Calculate the off-screen and overshoot positions based on start position
        SetupPositions();
        ShowWithScale();
    }

    private void SetupPositions()
    {
        switch (startPosition)
        {
            case StartPosition.Left:
                offScreenPosition = new Vector2(onScreenPosition.x - offsetDistance, onScreenPosition.y);
                overshootPosition = new Vector2(onScreenPosition.x + (offsetDistance * overshootAmount), onScreenPosition.y);
                break;
                
            case StartPosition.Right:
                offScreenPosition = new Vector2(onScreenPosition.x + offsetDistance, onScreenPosition.y);
                overshootPosition = new Vector2(onScreenPosition.x - (offsetDistance * overshootAmount), onScreenPosition.y);
                break;
                
            case StartPosition.Top:
                offScreenPosition = new Vector2(onScreenPosition.x, onScreenPosition.y + offsetDistance);
                overshootPosition = new Vector2(onScreenPosition.x, onScreenPosition.y - (offsetDistance * overshootAmount));
                break;
                
            case StartPosition.Bottom:
                offScreenPosition = new Vector2(onScreenPosition.x, onScreenPosition.y - offsetDistance);
                overshootPosition = new Vector2(onScreenPosition.x, onScreenPosition.y + (offsetDistance * overshootAmount));
                break;
                
            case StartPosition.Scale:
                // For scale, we'll use the same position but handle scaling in the animations
                offScreenPosition = onScreenPosition;
                overshootPosition = onScreenPosition;
                rectTransform.localScale = Vector3.zero;
                break;
        }
    }

    public void ShowPanel()
    {
        if (isAnimating) return;
        isAnimating = true;
        
        // Kill any ongoing tweens
        rectTransform.DOKill();
        gameObject.SetActive(true);

        if (startPosition == StartPosition.Scale)
        {
            ShowWithScale();
        }
        else
        {
            ShowWithSlide();
        }
    }

// Add these methods to your existing PanelAnimations class

public void ForceReset()
{
    isAnimating = false;
    rectTransform.DOKill();
}

// Modify HidePanel method
public void HidePanel()
{
    // Remove the isAnimating check temporarily for debugging
    //if (isAnimating) return;
    
    // Force reset state
    ForceReset();
    isAnimating = true;
    
    // Kill any ongoing tweens
    rectTransform.DOKill();
    

    if (startPosition == StartPosition.Scale)
    {
        HideWithScale();
    }
    else
    {
        HideWithSlide();
    }
}

    private void ShowWithScale()
    {
        rectTransform.localScale = Vector3.zero;
        
        Sequence sequence = DOTween.Sequence();
        
        // First scale up beyond the target scale
        sequence.Append(rectTransform.DOScale(Vector3.one * (1 + overshootAmount), animationDuration * 0.6f));
        
        // Then settle back to normal scale
        sequence.Append(rectTransform.DOScale(Vector3.one, animationDuration * 0.4f)
            .SetEase(easeType));
            
        sequence.OnComplete(() => isAnimating = false);
    }

    private void ShowWithSlide()
    {
        rectTransform.anchoredPosition = offScreenPosition;
        
        Sequence sequence = DOTween.Sequence();
        
        // First slide past the target position
        sequence.Append(rectTransform.DOAnchorPos(overshootPosition, animationDuration * 0.6f));
        
        // Then settle back to the proper position
        sequence.Append(rectTransform.DOAnchorPos(onScreenPosition, animationDuration * 0.4f)
            .SetEase(easeType));
            
        sequence.OnComplete(() => isAnimating = false);
    }

    public void HideWithScale()
    {
        Sequence sequence = DOTween.Sequence();
        
        // First scale up slightly
        sequence.Append(rectTransform.DOScale(Vector3.one * (1 + (overshootAmount * 0.5f)), animationDuration * 0.3f));
        
        // Then scale down to zero
        sequence.Append(rectTransform.DOScale(Vector3.zero, animationDuration * 0.7f)
            .SetEase(easeType));
            
        sequence.OnComplete(() => {
            isAnimating = false;
            gameObject.SetActive(false);
                    // Reset scale back to 1 after deactivating
        rectTransform.localScale = Vector3.one;
        });
    }

    private void HideWithSlide()
    {
        Sequence sequence = DOTween.Sequence();
        
        // First move slightly in the opposite direction
        sequence.Append(rectTransform.DOAnchorPos(
            Vector2.Lerp(onScreenPosition, overshootPosition, 0.3f), 
            animationDuration * 0.3f));
        
        // Then slide to the off-screen position
        sequence.Append(rectTransform.DOAnchorPos(offScreenPosition, animationDuration * 0.7f)
            .SetEase(easeType));
            
        sequence.OnComplete(() => {
            isAnimating = false;
            gameObject.SetActive(false);
        });
    }

    private void OnDestroy()
    {
        rectTransform.DOKill();
    }
}
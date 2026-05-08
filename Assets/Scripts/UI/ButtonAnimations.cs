using UnityEngine;
using DG.Tweening;
using UnityEngine.UI;
using UnityEngine.EventSystems;

public class ButtonAnimations : MonoBehaviour, IPointerEnterHandler, IPointerExitHandler, IPointerDownHandler, IPointerUpHandler
{
    [Header("Animation Settings")]
    [SerializeField] private float animationDuration = 0.5f;
    [SerializeField] private float overshootScale = 1.2f;
    [SerializeField] private Ease easeType = Ease.OutBack;
    
    [Header("Hover Settings")]
    [SerializeField] private float hoverScale = 1.1f;
    [SerializeField] private float hoverDuration = 0.3f;
    [SerializeField] private float hoverOvershoot = 1.15f;
    
    [Header("Click Settings")]
    [SerializeField] private float clickSquishScale = 0.9f;
    [SerializeField] private float clickDuration = 0.2f;
    [SerializeField] private float clickOvershoot = 0.85f;

    [Header("Behavior")]
    [SerializeField] private bool scaleOutOnClick = false; // New field to control behavior
    
    private Vector3 originalScale;
    private RectTransform rectTransform;
    private bool isHovering = false;
    private bool isPressed = false;

    private void Awake()
    {
        rectTransform = GetComponent<RectTransform>();
        originalScale = rectTransform.localScale;
        
        if (scaleOutOnClick && TryGetComponent<Button>(out Button button))
        {
            button.onClick.AddListener(ScaleOutAnimation);
        }
    }

    public void ScaleOutAnimation()
    {
         Debug.Log($"ScaleOut called on {gameObject.name} from: {new System.Diagnostics.StackTrace().ToString()}");
        rectTransform.DOKill();
        isHovering = false;
        isPressed = false;
        
        Sequence sequence = DOTween.Sequence();
        sequence.Append(rectTransform.DOScale(originalScale * overshootScale, animationDuration * 0.4f));
        sequence.Append(rectTransform.DOScale(Vector3.zero, animationDuration * 0.6f)
            .SetEase(easeType));
    }

    public float GetAnimationDuration()
    {
        return animationDuration;
    }

    public void ScaleInAnimation()
    {
         Debug.Log($"ScaleIn Animation triggered on {gameObject.name} from:\n{new System.Diagnostics.StackTrace().ToString()}");
        rectTransform.DOKill();
        isHovering = false;
        isPressed = false;
        
        rectTransform.localScale = Vector3.zero;
        
        Sequence sequence = DOTween.Sequence();
        sequence.Append(rectTransform.DOScale(originalScale * overshootScale, animationDuration * 0.6f));
        sequence.Append(rectTransform.DOScale(originalScale, animationDuration * 0.4f)
            .SetEase(easeType));
    }

    public void OnPointerEnter(PointerEventData eventData)
    {
        if (rectTransform.localScale == Vector3.zero || isPressed) return;
        
        isHovering = true;
        
        rectTransform.DOKill();
        
        Sequence sequence = DOTween.Sequence();
        sequence.Append(rectTransform.DOScale(originalScale * hoverOvershoot, hoverDuration * 0.6f));
        sequence.Append(rectTransform.DOScale(originalScale * hoverScale, hoverDuration * 0.4f)
            .SetEase(easeType));
    }

    public void OnPointerExit(PointerEventData eventData)
    {
        if (!isHovering) return;
        
        isHovering = false;
        isPressed = false;
        
        rectTransform.DOKill();
        
        Sequence sequence = DOTween.Sequence();
        sequence.Append(rectTransform.DOScale(originalScale * 0.9f, hoverDuration * 0.6f));
        sequence.Append(rectTransform.DOScale(originalScale, hoverDuration * 0.4f)
            .SetEase(easeType));
    }

    public void OnPointerDown(PointerEventData eventData)
    {
        if (rectTransform.localScale == Vector3.zero) return;
        
        isPressed = true;
        
        rectTransform.DOKill();
        
        // Create click animation sequence that squishes the button
        Sequence sequence = DOTween.Sequence();
        
        // First squish past the target scale
        sequence.Append(rectTransform.DOScale(new Vector3(
            originalScale.x * clickOvershoot * 1.1f,  // Wider
            originalScale.y * clickOvershoot * 0.9f,  // Shorter
            originalScale.z
        ), clickDuration * 0.4f));
        
        // Then settle to the clicked state
        sequence.Append(rectTransform.DOScale(new Vector3(
            originalScale.x * clickSquishScale * 1.05f,  // Slightly wide
            originalScale.y * clickSquishScale * 0.95f,  // Slightly short
            originalScale.z
        ), clickDuration * 0.6f)
            .SetEase(easeType));
    }

    public void OnPointerUp(PointerEventData eventData)
    {
        if (!isPressed) return;
        
        isPressed = false;
        
        rectTransform.DOKill();
        
        Vector3 targetScale = isHovering ? originalScale * hoverScale : originalScale;
        
        // Create release animation sequence
        Sequence sequence = DOTween.Sequence();
        
        // First bounce back past the target scale
        sequence.Append(rectTransform.DOScale(new Vector3(
            targetScale.x * 0.95f,  // Slightly narrow
            targetScale.y * 1.05f,  // Slightly tall
            targetScale.z
        ), clickDuration * 0.4f));
        
        // Then settle to the appropriate scale (hover or original)
        sequence.Append(rectTransform.DOScale(targetScale, clickDuration * 0.6f)
            .SetEase(easeType));
    }

    private void OnDestroy()
    {
        rectTransform.DOKill();
    }
}
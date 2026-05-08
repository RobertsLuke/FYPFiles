using UnityEngine;
using UnityEngine.UI;
using DG.Tweening;

public class GamescenePanelAnimationManager : MonoBehaviour
{
    [Header("UI References")]
    [SerializeField] private Button questionButton;
    [SerializeField] private Button explanationButton;
    [SerializeField] private RectTransform questionPanel;
    [SerializeField] private RectTransform explanationPanel;

    [Header("Button Sprites")]
    [SerializeField] private Sprite blueButtonSprite;
    [SerializeField] private Sprite orangeButtonSprite;

    [Header("Animation Settings")]
    [SerializeField] private float animationDuration = 0.5f;
    [SerializeField] private float overshootAmount = 0.2f;
    [SerializeField] private Ease easeType = Ease.OutBack;
    [SerializeField] private float offsetDistance = 1000f;

    private Vector2 questionPanelStartPos;
    private Vector2 explanationPanelStartPos;
    private bool isAnimating = false;
    
    private Image questionButtonImage;
    private Image explanationButtonImage;

    private void Awake()
    {
        // Store initial positions
        questionPanelStartPos = questionPanel.anchoredPosition;
        explanationPanelStartPos = explanationPanel.anchoredPosition;

        // Get button image components
        questionButtonImage = questionButton.GetComponent<Image>();
        explanationButtonImage = explanationButton.GetComponent<Image>();

        // Set up button listeners
        questionButton.onClick.AddListener(ShowQuestionPanel);
        explanationButton.onClick.AddListener(ShowExplanationPanel);

        // Initialize positions (question panel visible, explanation panel off-screen right)
        questionPanel.anchoredPosition = questionPanelStartPos;
        explanationPanel.anchoredPosition = new Vector2(explanationPanelStartPos.x + offsetDistance, explanationPanelStartPos.y);

        // Initialize button sprites (question active by default)
        SetButtonSprites(isQuestionActive: true);
    }

    private void SetButtonSprites(bool isQuestionActive)
    {
        questionButtonImage.sprite = isQuestionActive ? blueButtonSprite : orangeButtonSprite;
        explanationButtonImage.sprite = isQuestionActive ? orangeButtonSprite : blueButtonSprite;
    }

    private void ShowQuestionPanel()
    {
        if (isAnimating) return;
        isAnimating = true;

        // Swap button sprites
        SetButtonSprites(isQuestionActive: true);

        // Kill any ongoing tweens
        questionPanel.DOKill();
        explanationPanel.DOKill();

        Sequence sequence = DOTween.Sequence();

        // Animate question panel from right (if it's off-screen) to original position
        sequence.Join(questionPanel.DOAnchorPosX(questionPanelStartPos.x, animationDuration)
            .SetEase(easeType));

        // Animate explanation panel to off-screen right
        sequence.Join(explanationPanel.DOAnchorPosX(explanationPanelStartPos.x + offsetDistance, animationDuration)
            .SetEase(easeType));

        sequence.OnComplete(() => {
            isAnimating = false;
        });
    }

    private void ShowExplanationPanel()
    {
        if (isAnimating) return;
        isAnimating = true;

        // Swap button sprites
        SetButtonSprites(isQuestionActive: false);

        // Kill any ongoing tweens
        questionPanel.DOKill();
        explanationPanel.DOKill();

        Sequence sequence = DOTween.Sequence();

        // Animate question panel to off-screen left
        sequence.Join(questionPanel.DOAnchorPosX(questionPanelStartPos.x - offsetDistance, animationDuration)
            .SetEase(easeType));

        // Animate explanation panel from off-screen right to original position
        sequence.Join(explanationPanel.DOAnchorPosX(explanationPanelStartPos.x, animationDuration)
            .SetEase(easeType));

        sequence.OnComplete(() => {
            isAnimating = false;
        });
    }

    public void ForceReset()
    {
        isAnimating = false;
        questionPanel.DOKill();
        explanationPanel.DOKill();
        
        // Reset to initial state (question panel visible, explanation off-screen)
        questionPanel.anchoredPosition = questionPanelStartPos;
        explanationPanel.anchoredPosition = new Vector2(explanationPanelStartPos.x + offsetDistance, explanationPanelStartPos.y);
        
        // Reset button sprites to initial state
        SetButtonSprites(isQuestionActive: true);
    }

    private void OnDestroy()
    {
        // Clean up listeners
        questionButton.onClick.RemoveListener(ShowQuestionPanel);
        explanationButton.onClick.RemoveListener(ShowExplanationPanel);
        
        // Kill any ongoing tweens
        questionPanel.DOKill();
        explanationPanel.DOKill();
    }
}
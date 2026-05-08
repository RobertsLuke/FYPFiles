using UnityEngine;
using DG.Tweening;

public class UFOHover : MonoBehaviour
{
    [Header("Bobbing Settings")]
    public float bobbingHeight = 0.5f;
    public float bobbingDuration = 2f;

    [Header("Side-to-Side Settings")]
    public float sideToSideDistance = 1f;
    public float sideToSideDuration = 3f;

    [Header("Rotation Settings")]
    public float rotationSpeed = 45f;

    private Sequence hoverSequence;
    private Vector3 initialPosition;
    private RectTransform rectTransform;

    void Start()
    {
        rectTransform = GetComponent<RectTransform>();
        initialPosition = rectTransform.anchoredPosition;
        CreateHoverMovement();
    }

    void CreateHoverMovement()
    {
        if (hoverSequence != null && hoverSequence.IsActive())
        {
            hoverSequence.Kill();
        }

        hoverSequence = DOTween.Sequence();

        // Bobbing up and down using anchoredPosition
        hoverSequence.Append(rectTransform.DOAnchorPosY(initialPosition.y + bobbingHeight, bobbingDuration / 2f)
            .SetEase(Ease.InOutSine));
        hoverSequence.Append(rectTransform.DOAnchorPosY(initialPosition.y, bobbingDuration / 2f)
            .SetEase(Ease.InOutSine));

        // Side-to-side movement using anchoredPosition
        hoverSequence.Join(rectTransform.DOAnchorPosX(initialPosition.x + sideToSideDistance, sideToSideDuration / 2f)
            .SetEase(Ease.InOutSine));
        hoverSequence.Append(rectTransform.DOAnchorPosX(initialPosition.x - sideToSideDistance, sideToSideDuration)
            .SetEase(Ease.InOutSine));
        hoverSequence.Append(rectTransform.DOAnchorPosX(initialPosition.x, sideToSideDuration / 2f)
            .SetEase(Ease.InOutSine));

        hoverSequence.SetLoops(-1, LoopType.Restart);

        StartRotation();
    }

    void StartRotation()
    {
        transform.DORotate(new Vector3(0, 360, 0), rotationSpeed, RotateMode.LocalAxisAdd)
            .SetEase(Ease.Linear)
            .SetLoops(-1, LoopType.Incremental);
    }

    void OnDestroy()
    {
        // Clean up DOTween animations
        if (hoverSequence != null)
        {
            hoverSequence.Kill();
        }
        DOTween.Kill(transform);
    }
}
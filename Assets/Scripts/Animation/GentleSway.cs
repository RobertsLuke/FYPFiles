using UnityEngine;
using DG.Tweening;

public class GentleDrift : MonoBehaviour 
{
    [Header("Drift Settings")]
    [SerializeField] private float driftAmount = 10f;
    [SerializeField] private float minDuration = 1.5f;
    [SerializeField] private float maxDuration = 3f;

    private RectTransform rectTransform;
    private Vector2 startAnchoredPosition;

    private void Start()
    {
        rectTransform = GetComponent<RectTransform>();
        startAnchoredPosition = rectTransform.anchoredPosition;
        CreateRandomDrift();
    }

    private void CreateRandomDrift()
    {
        float randomX = Random.Range(-driftAmount, driftAmount);
        float randomY = Random.Range(-driftAmount, driftAmount);
        Vector2 randomTarget = startAnchoredPosition + new Vector2(randomX, randomY);

        float duration = Random.Range(minDuration, maxDuration);

        rectTransform.DOAnchorPos(randomTarget, duration)
            .SetEase(Ease.InOutSine)
            .OnComplete(() => {
                CreateRandomDrift();
            });
    }

    private void OnDestroy()
    {
        DOTween.Kill(rectTransform);
    }
}
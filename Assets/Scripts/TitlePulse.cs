using UnityEngine;
using DG.Tweening;

public class TitlePulse : MonoBehaviour 
{
   [Header("Pulse Settings")]
   [SerializeField] private float minScale = 0.95f;
   [SerializeField] private float maxScale = 1.1f;
   [SerializeField] private float pulseDuration = 2f;
   [SerializeField] private float yScaleMultiplier = 0.5f;
   [SerializeField] private Ease easeType = Ease.InOutSine;

   private RectTransform rectTransform;
   private Vector3 originalScale;
   private Sequence pulseSequence;

   private void Start()
   {
       rectTransform = GetComponent<RectTransform>();
       originalScale = rectTransform.localScale;
       StartPulseAnimation();
   }

   private void StartPulseAnimation()
   {
       pulseSequence = DOTween.Sequence();
       
       Vector3 maxScaleVec = new Vector3(
           originalScale.x * maxScale,
           originalScale.y * (1 + ((maxScale - 1) * yScaleMultiplier)),
           originalScale.z
       );

       // Start from original scale to prevent jolts
       pulseSequence.Append(rectTransform.DOScale(maxScaleVec, pulseDuration/2).SetEase(easeType));
       pulseSequence.Append(rectTransform.DOScale(originalScale, pulseDuration/2).SetEase(easeType));
       pulseSequence.SetLoops(-1);
   }

   private void OnDestroy()
   {
       pulseSequence?.Kill();
   }
}
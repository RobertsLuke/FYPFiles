using DG.Tweening;
using UnityEngine;

public class GrowAndShrinkAnimation : MonoBehaviour
{
   [SerializeField][Range(0f, 1f)] private float scaleModifier = 0.2f;
   [SerializeField] private float duration = 1f;
   [SerializeField] private Ease easeType = Ease.InOutSine;
   
   private Vector3 originalScale;
   
   private void Start()
   {
       originalScale = transform.localScale;
       float maxScale = 1f + scaleModifier;
       float minScale = 1f - scaleModifier;
       
       transform.DOScale(originalScale * maxScale, duration)
           .SetEase(easeType)
           .SetLoops(-1, LoopType.Yoyo);
   }
   
   private void OnDestroy()
   {
       DOTween.Kill(transform);
   }
}
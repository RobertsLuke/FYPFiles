using DG.Tweening;
using UnityEngine;

public class RotationAnimation : MonoBehaviour
{
   [SerializeField] private float rotationAmount = 15f;
   [SerializeField] private float duration = 1f;
   [SerializeField] private Ease easeType = Ease.InOutSine;
   
   private void Start()
   {
       transform.DORotate(new Vector3(0, 0, rotationAmount), duration)
           .SetEase(easeType)
           .SetLoops(-1, LoopType.Yoyo);
   }
   
   private void OnDestroy()
   {
       DOTween.Kill(transform);
   }
}
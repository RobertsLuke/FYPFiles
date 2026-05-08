using DG.Tweening;
using UnityEngine;

public class OrbitAnimation : MonoBehaviour
{
   [SerializeField] private float radius = 2f;
   [SerializeField] private float duration = 4f;
   [SerializeField] private bool clockwise = true;
   
   private void Start()
   {
       transform.DOPath(CreateCirclePath(), duration, PathType.CatmullRom)
           .SetEase(Ease.Linear)
           .SetLoops(-1);
           
       DOTween.To(() => transform.rotation.eulerAngles.z,
           z => transform.rotation = Quaternion.Euler(0, 0, z),
           clockwise ? 360 : -360, duration)
           .SetEase(Ease.Linear)
           .SetLoops(-1)
           .SetRelative();
   }

   private Vector3[] CreateCirclePath()
   {
       int points = 12;
       Vector3[] path = new Vector3[points];
       Vector3 startPos = transform.position;

       for (int i = 0; i < points; i++)
       {
           float angle = i * (360f / points) * Mathf.Deg2Rad;
           float x = startPos.x + radius * Mathf.Cos(angle);
           float y = startPos.y + radius * Mathf.Sin(angle);
           path[i] = new Vector3(x, y, 0);
       }
       return path;
   }

   private void OnDestroy()
   {
       DOTween.Kill(transform);
   }
}
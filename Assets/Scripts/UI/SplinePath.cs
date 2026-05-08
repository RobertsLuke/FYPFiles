using UnityEngine;
using System.Collections.Generic;

public class SplinePath : MonoBehaviour
{
    [SerializeField] public LevelPathData pathData;
    [SerializeField] private bool showGizmos = true;
    [SerializeField] private Color pathColor = Color.white;
    [SerializeField] private Color controlPointColor = Color.yellow;
    
    private List<Vector2> calculatedPoints = new List<Vector2>();
    private const float SEGMENT_RESOLUTION = 0.05f;

    public LevelPathData PathData => pathData;
    
    private void Awake()
    {
        CalculatePath();
    }
    
    private void CalculatePath()
    {
        if (pathData == null) return;
        
        calculatedPoints.Clear();
        
        for (int i = 0; i < pathData.pathPoints.Count - 1; i++)
        {
            var p0 = pathData.pathPoints[i];
            var p1 = pathData.pathPoints[i + 1];
            
            for (float t = 0; t <= 1; t += SEGMENT_RESOLUTION)
            {
                Vector2 point = CalculateBezierPoint(
                    p0.position,
                    p0.controlPoint2,
                    p1.controlPoint1,
                    p1.position,
                    t
                );
                calculatedPoints.Add(point);
            }
        }
    }
    
    private Vector2 CalculateBezierPoint(Vector2 p0, Vector2 p1, Vector2 p2, Vector2 p3, float t)
    {
        float u = 1 - t;
        float tt = t * t;
        float uu = u * u;
        float uuu = uu * u;
        float ttt = tt * t;
        
        Vector2 point = uuu * p0;
        point += 3 * uu * t * p1;
        point += 3 * u * tt * p2;
        point += ttt * p3;
        
        return point;
    }
    
    public Vector2 GetPointAtDistance(float distance)
    {
        if (calculatedPoints.Count < 2)
            return Vector2.zero;
            
        float totalLength = GetTotalPathLength();
        float normalizedDistance = Mathf.Clamp01(distance / totalLength);
        int targetIndex = Mathf.FloorToInt(normalizedDistance * (calculatedPoints.Count - 1));
        
        return calculatedPoints[targetIndex];
    }
    
    public float GetTotalPathLength()
    {
        float length = 0;
        for (int i = 0; i < calculatedPoints.Count - 1; i++)
        {
            length += Vector2.Distance(calculatedPoints[i], calculatedPoints[i + 1]);
        }
        return length;
    }
    
#if UNITY_EDITOR
    private void OnDrawGizmos()
    {
        if (!showGizmos || pathData == null)
            return;
            
        // Draw control points and handles
        Gizmos.color = controlPointColor;
        foreach (var point in pathData.pathPoints)
        {
            Gizmos.DrawWireSphere(point.position, 0.2f);
            Gizmos.DrawLine(point.position, point.controlPoint1);
            Gizmos.DrawLine(point.position, point.controlPoint2);
            Gizmos.DrawWireSphere(point.controlPoint1, 0.1f);
            Gizmos.DrawWireSphere(point.controlPoint2, 0.1f);
        }
        
        // Draw calculated path
        Gizmos.color = pathColor;
        for (int i = 0; i < calculatedPoints.Count - 1; i++)
        {
            Gizmos.DrawLine(calculatedPoints[i], calculatedPoints[i + 1]);
        }
    }
#endif
}
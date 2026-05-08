using UnityEngine;

public class SpawnPath : MonoBehaviour 
{
    private Transform[] points;
    private bool initialized = false;

    private void Awake()
    {
        InitializePoints();
    }

    private void InitializePoints()
    {
        points = new Transform[transform.childCount];
        for (int i = 0; i < transform.childCount; i++)
        {
            points[i] = transform.GetChild(i);
        }
        initialized = true;
        Debug.Log($"SpawnPath initialized with {points.Length} points");
    }

    // Draw in editor to help with placement
    private void OnDrawGizmos()
    {
        // For editor visualization, get children every time gizmos are drawn
        Transform[] editorPoints = new Transform[transform.childCount];
        for (int i = 0; i < transform.childCount; i++)
        {
            editorPoints[i] = transform.GetChild(i);
        }

        if (editorPoints.Length < 2)
            return;

        // Draw lines between points
        Gizmos.color = Color.yellow;
        for (int i = 0; i < editorPoints.Length - 1; i++)
        {
            if (editorPoints[i] != null && editorPoints[i + 1] != null)
            {
                Gizmos.DrawLine(editorPoints[i].position, editorPoints[i + 1].position);
                Gizmos.DrawSphere(editorPoints[i].position, 0.5f);
            }
        }
        // Draw sphere at last point
        if (editorPoints[editorPoints.Length - 1] != null)
        {
            Gizmos.DrawSphere(editorPoints[editorPoints.Length - 1].position, 0.5f);
        }
    }

    public Transform[] GetPathPoints()
    {
        return points;
    }
}
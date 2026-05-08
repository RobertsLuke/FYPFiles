using UnityEngine;
using UnityEngine.UI;

public class BezierPath : MonoBehaviour 
{
    [System.Serializable]
    public class BezierPoint
    {
        public Vector2 point;
        public Vector2 handleA;
        public Vector2 handleB;

        public BezierPoint(Vector2 position)
        {
            point = position;
            handleA = position + Vector2.left * 50;
            handleB = position + Vector2.right * 50;
        }
    }

    public BezierPoint[] points = new BezierPoint[2];
    [SerializeField] private GameObject buttonPrefab;
    [SerializeField] private RectTransform buttonContainer;
    [SerializeField] private int previewButtonCount = 5;
    [SerializeField] private bool showButtonPreviews = true;
    [SerializeField] private float previewButtonSize = 5f;

    private void Reset()
    {
        // Initialize with two points when component is first added
        points = new BezierPoint[2] 
        {
            new BezierPoint(Vector2.zero),
            new BezierPoint(new Vector2(200, 0))
        };
    }

    // Get position along the path (t from 0 to 1)
    public Vector2 GetPointOnPath(float t)
    {
        // Find which curve segment we're on
        float segmentT = t * (points.Length - 1);
        int i = Mathf.FloorToInt(segmentT);
        float curveT = segmentT - i;

        // Clamp to last segment
        i = Mathf.Min(i, points.Length - 2);

        return EvaluateCubicBezier(
            points[i].point,
            points[i].handleB,
            points[i + 1].handleA,
            points[i + 1].point,
            curveT
        );
    }

    private Vector2 EvaluateCubicBezier(Vector2 p0, Vector2 p1, Vector2 p2, Vector2 p3, float t)
    {
        float u = 1 - t;
        float tt = t * t;
        float uu = u * u;
        float uuu = uu * u;
        float ttt = tt * t;

        Vector2 result = uuu * p0;
        result += 3 * uu * t * p1;
        result += 3 * u * tt * p2;
        result += ttt * p3;

        return result;
    }

    public void CreateButtons(int numberOfButtons)
    {
        if (buttonPrefab == null || buttonContainer == null) return;

        // Clear existing buttons
        foreach (Transform child in buttonContainer)
        {
            Destroy(child.gameObject);
        }

        // Create new buttons along the path
        for (int i = 0; i < numberOfButtons; i++)
        {
            float t = numberOfButtons > 1 ? (float)i / (numberOfButtons - 1) : 0;
            Vector2 position = GetPointOnPath(t);

            GameObject buttonObj = Instantiate(buttonPrefab, buttonContainer);
            RectTransform rectTransform = buttonObj.GetComponent<RectTransform>();
            rectTransform.anchoredPosition = position;
        }
    }
}
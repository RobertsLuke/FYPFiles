#if UNITY_EDITOR
using UnityEditor;
using UnityEngine;

[CustomEditor(typeof(SplinePath))]
public class PathEditor : Editor
{
    private SplinePath splinePath;
    private LevelPathData pathData;
    private bool isEditingPath;
    private int selectedPointIndex = -1;
    
    private void OnEnable()
    {
        splinePath = (SplinePath)target;
        pathData = splinePath.PathData; // Use the property instead
    }
    
    // Rest of the PathEditor code remains the same...
    public override void OnInspectorGUI()
    {
        DrawDefaultInspector();
        
        EditorGUILayout.Space();
        if (GUILayout.Button(isEditingPath ? "Stop Editing Path" : "Edit Path"))
        {
            isEditingPath = !isEditingPath;
            selectedPointIndex = -1;
            SceneView.RepaintAll();
        }
        
        if (isEditingPath)
        {
            EditorGUILayout.HelpBox("Click in scene view to add points\nHold Ctrl and click point to delete", MessageType.Info);
        }
    }
    
    private void OnSceneGUI()
    {
        if (!isEditingPath || pathData == null)
            return;
            
        Event e = Event.current;
        if (e.type == EventType.MouseDown && e.button == 0)
        {
            Ray ray = HandleUtility.GUIPointToWorldRay(e.mousePosition);
            Vector2 mousePosition = ray.origin;
            
            if (e.control)
            {
                // Remove point if Ctrl is held
                RemoveNearestPoint(mousePosition);
            }
            else
            {
                // Add new point
                AddNewPoint(mousePosition);
            }
            
            e.Use();
        }
        
        // Handle point manipulation
        for (int i = 0; i < pathData.pathPoints.Count; i++)
        {
            EditorGUI.BeginChangeCheck();
            Vector2 newPos = Handles.PositionHandle(pathData.pathPoints[i].position, Quaternion.identity);
            if (EditorGUI.EndChangeCheck())
            {
                Undo.RecordObject(pathData, "Move Path Point");
                pathData.pathPoints[i].position = newPos;
                EditorUtility.SetDirty(pathData);
            }
        }
    }
    
    private void AddNewPoint(Vector2 position)
    {
        Undo.RecordObject(pathData, "Add Path Point");
        
        PathPoint newPoint = new PathPoint
        {
            position = position,
            controlPoint1 = position + Vector2.left,
            controlPoint2 = position + Vector2.right
        };
        
        pathData.pathPoints.Add(newPoint);
        EditorUtility.SetDirty(pathData);
    }
    
    private void RemoveNearestPoint(Vector2 position)
    {
        if (pathData.pathPoints.Count == 0)
            return;
            
        float minDistance = float.MaxValue;
        int indexToRemove = -1;
        
        for (int i = 0; i < pathData.pathPoints.Count; i++)
        {
            float distance = Vector2.Distance(position, pathData.pathPoints[i].position);
            if (distance < minDistance)
            {
                minDistance = distance;
                indexToRemove = i;
            }
        }
        
        if (indexToRemove >= 0 && minDistance < 0.5f)
        {
            Undo.RecordObject(pathData, "Remove Path Point");
            pathData.pathPoints.RemoveAt(indexToRemove);
            EditorUtility.SetDirty(pathData);
        }
    }
}
#endif
using UnityEngine;
using UnityEditor;

[CustomEditor(typeof(BezierPath))]
public class BezierPathEditor : Editor 
{
    private BezierPath bezierPath;
    private SerializedProperty points;
    private SerializedProperty previewButtonCount;
    private SerializedProperty showButtonPreviews;
    private const float handleSize = 10f;
    private const float controlPointSize = 7f;
    private SerializedProperty previewButtonSize;
    private bool showControlPoints = true;

    private void OnEnable()
    {
        bezierPath = target as BezierPath;
        points = serializedObject.FindProperty("points");
        previewButtonCount = serializedObject.FindProperty("previewButtonCount");
        showButtonPreviews = serializedObject.FindProperty("showButtonPreviews");
        previewButtonSize = serializedObject.FindProperty("previewButtonSize");
    }

    public override void OnInspectorGUI()
    {
        serializedObject.Update();

        EditorGUILayout.PropertyField(serializedObject.FindProperty("buttonPrefab"));
        EditorGUILayout.PropertyField(serializedObject.FindProperty("buttonContainer"));

        EditorGUILayout.Space();
        EditorGUILayout.LabelField("Preview Settings", EditorStyles.boldLabel);
        
        // Button preview controls
        EditorGUI.BeginChangeCheck();
        EditorGUILayout.PropertyField(showButtonPreviews, new GUIContent("Show Button Previews"));
        
        if (showButtonPreviews.boolValue)
        {
            EditorGUI.indentLevel++;
            EditorGUILayout.PropertyField(previewButtonCount, new GUIContent("Number of Buttons"));
            previewButtonCount.intValue = Mathf.Max(1, previewButtonCount.intValue); // Ensure at least 1 button
            EditorGUILayout.PropertyField(previewButtonSize, new GUIContent("Preview Size"));
            previewButtonSize.floatValue = Mathf.Max(1f, previewButtonSize.floatValue); // Ensure positive size
            EditorGUI.indentLevel--;
        }

        EditorGUILayout.Space();
        EditorGUILayout.LabelField("Path Settings", EditorStyles.boldLabel);
        showControlPoints = EditorGUILayout.Toggle("Show Control Points", showControlPoints);

        EditorGUILayout.Space();
        if (GUILayout.Button("Add Point"))
        {
            Undo.RecordObject(bezierPath, "Add Point");
            var list = points.GetArrayElementAtIndex(points.arraySize - 1);
            Vector2 lastPoint = list.FindPropertyRelative("point").vector2Value;
            Vector2 direction = (lastPoint - points.GetArrayElementAtIndex(points.arraySize - 2).FindPropertyRelative("point").vector2Value).normalized;
            
            points.arraySize++;
            var newPoint = points.GetArrayElementAtIndex(points.arraySize - 1);
            newPoint.FindPropertyRelative("point").vector2Value = lastPoint + direction * 100;
            newPoint.FindPropertyRelative("handleA").vector2Value = lastPoint + direction * 50;
            newPoint.FindPropertyRelative("handleB").vector2Value = lastPoint + direction * 150;
        }

        if (points.arraySize > 2 && GUILayout.Button("Remove Last Point"))
        {
            Undo.RecordObject(bezierPath, "Remove Point");
            points.arraySize--;
        }

        serializedObject.ApplyModifiedProperties();
    }

    private void OnSceneGUI()
    {
        // Draw the path
        for (int i = 0; i < points.arraySize - 1; i++)
        {
            DrawBezierSegment(i);
        }

        if (showControlPoints)
        {
            // Draw control points and handles
            for (int i = 0; i < points.arraySize; i++)
            {
                DrawControlPoint(i);
            }
        }

        // Draw button previews
        if (showButtonPreviews.boolValue && previewButtonCount.intValue > 0)
        {
            DrawButtonPreviews();
        }
    }

    private void DrawButtonPreviews()
    {
        int buttonCount = previewButtonCount.intValue;
        for (int i = 0; i < buttonCount; i++)
        {
            float t = buttonCount > 1 ? (float)i / (buttonCount - 1) : 0;
            Vector2 position = bezierPath.GetPointOnPath(t);

            // Draw button preview
            Handles.color = new Color(0.2f, 0.8f, 1f, 0.8f);
            Handles.DrawSolidDisc(position, Vector3.forward, previewButtonSize.floatValue);
            
            // Draw button number
            GUIStyle style = new GUIStyle();
            style.normal.textColor = Color.black;
            style.alignment = TextAnchor.MiddleCenter;
            style.fontSize = 12;
            style.fontStyle = FontStyle.Bold;
            Handles.Label(position, (i + 1).ToString(), style);
        }
    }

    private void DrawBezierSegment(int index)
    {
        var start = points.GetArrayElementAtIndex(index);
        var end = points.GetArrayElementAtIndex(index + 1);

        Vector2 p0 = start.FindPropertyRelative("point").vector2Value;
        Vector2 p1 = start.FindPropertyRelative("handleB").vector2Value;
        Vector2 p2 = end.FindPropertyRelative("handleA").vector2Value;
        Vector2 p3 = end.FindPropertyRelative("point").vector2Value;

        Handles.color = Color.white;
        Handles.DrawBezier(
            p0, p3, p1, p2,
            Color.white, null, 2f
        );
    }

    private void DrawControlPoint(int index)
    {
        var point = points.GetArrayElementAtIndex(index);
        Vector2 position = point.FindPropertyRelative("point").vector2Value;
        Vector2 handleA = point.FindPropertyRelative("handleA").vector2Value;
        Vector2 handleB = point.FindPropertyRelative("handleB").vector2Value;

        // Draw main point
        Handles.color = Color.white;
        EditorGUI.BeginChangeCheck();
        var fmh_150_64_638735781481005359 = Quaternion.identity; Vector2 newPosition = Handles.FreeMoveHandle(position, 
            handleSize, Vector2.zero, Handles.CircleHandleCap);
        if (EditorGUI.EndChangeCheck())
        {
            Undo.RecordObject(bezierPath, "Move Point");
            Vector2 delta = newPosition - position;
            point.FindPropertyRelative("point").vector2Value = newPosition;
            point.FindPropertyRelative("handleA").vector2Value = handleA + delta;
            point.FindPropertyRelative("handleB").vector2Value = handleB + delta;
            serializedObject.ApplyModifiedProperties();
        }

        // Draw handles
        Handles.color = Color.yellow;
        EditorGUI.BeginChangeCheck();
        var fmh_165_62_638735781481024224 = Quaternion.identity; Vector2 newHandleA = Handles.FreeMoveHandle(handleA,
            controlPointSize, Vector2.zero, Handles.CircleHandleCap);
        if (EditorGUI.EndChangeCheck())
        {
            Undo.RecordObject(bezierPath, "Move Handle");
            point.FindPropertyRelative("handleA").vector2Value = newHandleA;
            serializedObject.ApplyModifiedProperties();
        }

        EditorGUI.BeginChangeCheck();
        var fmh_175_62_638735781481030194 = Quaternion.identity; Vector2 newHandleB = Handles.FreeMoveHandle(handleB,
            controlPointSize, Vector2.zero, Handles.CircleHandleCap);
        if (EditorGUI.EndChangeCheck())
        {
            Undo.RecordObject(bezierPath, "Move Handle");
            point.FindPropertyRelative("handleB").vector2Value = newHandleB;
            serializedObject.ApplyModifiedProperties();
        }

        // Draw lines to handles
        Handles.color = Color.yellow;
        Handles.DrawLine(position, handleA);
        Handles.DrawLine(position, handleB);
    }
}
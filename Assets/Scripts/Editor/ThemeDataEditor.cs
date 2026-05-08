
// ThemeDataEditor.cs
#if UNITY_EDITOR
using UnityEditor;
using UnityEngine;
using System.Linq;

[CustomEditor(typeof(ThemeData))]
public class ThemeDataEditor : Editor
{
    private string coordInput = "";

    public override void OnInspectorGUI()
    {
        ThemeData themeData = (ThemeData)target;

        DrawDefaultInspector();

        EditorGUILayout.Space(10);
        EditorGUILayout.LabelField("Paste Coordinates", EditorStyles.boldLabel);
        
        EditorGUILayout.HelpBox(
            "Paste coordinates in the format:\n" +
            "x,y,z;x,y,z;x,y,z\n" +
            "Example: 100,200,0;-150,300,0;200,-100,0", 
            MessageType.Info
        );

        coordInput = EditorGUILayout.TextArea(coordInput, GUILayout.Height(100));

        if (GUILayout.Button("Parse Coordinates"))
        {
            ParseCoordinates(themeData);
        }

        if (GUILayout.Button("Clear All Positions"))
        {
            themeData.buttonPositions.Clear();
            EditorUtility.SetDirty(themeData);
        }
    }

    private void ParseCoordinates(ThemeData themeData)
    {
        string[] positions = coordInput.Split(';');
        themeData.buttonPositions.Clear();

        foreach (string pos in positions)
        {
            string[] coords = pos.Split(',');
            if (coords.Length == 3 &&
                float.TryParse(coords[0], out float x) &&
                float.TryParse(coords[1], out float y) &&
                float.TryParse(coords[2], out float z))
            {
                themeData.buttonPositions.Add(new Vector3(x, y, z));
            }
        }

        coordInput = ""; // Clear the input field
        EditorUtility.SetDirty(themeData);
    }
}
#endif
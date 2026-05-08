using UnityEngine;
using UnityEngine.EventSystems;
using UnityEditor;
using System.Collections.Generic;
using System.Text;

[CustomEditor(typeof(LevelButtonPlacer))]
public class LevelButtonPlacerEditor : Editor
{
    private LevelButtonPlacer placer;
    private bool isEditingPath = false;

    private void OnEnable()
    {
        placer = (LevelButtonPlacer)target;
        SceneView.duringSceneGui -= OnSceneGUI;
    }

    private void OnDisable()
    {
        SceneView.duringSceneGui -= OnSceneGUI;
        isEditingPath = false;
    }

    public override void OnInspectorGUI()
    {
        // Draw the default inspector
        DrawDefaultInspector();

        EditorGUILayout.Space(10);
        
        if (placer.buttonPrefab == null)
        {
            EditorGUILayout.HelpBox("Please assign a Button Prefab first!", MessageType.Warning);
            return;
        }

        // Edit Path button
        string buttonText = isEditingPath ? "Stop Editing" : "Edit Path";
        if (GUILayout.Button(buttonText))
        {
            isEditingPath = !isEditingPath;
            SceneView.duringSceneGui -= OnSceneGUI;
            if (isEditingPath)
            {
                SceneView.duringSceneGui += OnSceneGUI;
            }
        }

        // Copy Positions button
        if (GUILayout.Button("Copy Positions"))
        {
            CopyButtonPositions();
        }

        if (isEditingPath)
        {
            EditorGUILayout.HelpBox(
                "Ctrl + Click: Place new button\n" +
                "Alt + Click: Delete existing button", 
                MessageType.Info
            );
        }
    }

    private void OnSceneGUI(SceneView sceneView)
    {
        Event e = Event.current;
        
        // Handle 'E' key press
        if (e.type == EventType.KeyDown && e.keyCode == KeyCode.E)
        {
            // Get mouse position
            Vector2 mousePosition = e.mousePosition;
            
            // Convert to world position but keep original Z
            Vector3 spawnPosition;
            if (TryGetUIPosition(mousePosition, out spawnPosition))
            {
                PlaceButton(spawnPosition);
            }
            else
            {
                // If not UI, use scene view camera to place at mouse position
                Ray ray = HandleUtility.GUIPointToWorldRay(mousePosition);
                float distanceFromCamera = 10f; // You can adjust this value
                Vector3 position = ray.GetPoint(distanceFromCamera);
                
                // Keep original Z if there's already a button
                if (placer.placedButtons.Count > 0 && placer.placedButtons[0] != null)
                {
                    position.z = placer.placedButtons[0].transform.position.z;
                }
                
                PlaceButton(position);
            }
            
            e.Use();
        }
        
        // Original ctrl+click functionality
        if (e.type == EventType.MouseDown && e.control)
        {
            // Get mouse position
            Vector2 mousePosition = e.mousePosition;
            
            // Convert mouse position to world position
            Ray ray = HandleUtility.GUIPointToWorldRay(mousePosition);
            
            // Try UI raycast first
            Vector3 spawnPosition;
            if (TryGetUIPosition(mousePosition, out spawnPosition))
            {
                PlaceButton(spawnPosition);
            }
            // If UI raycast fails, try 3D raycast
            else
            {
                RaycastHit hit;
                if (Physics.Raycast(ray, out hit))
                {
                    PlaceButton(hit.point);
                }
                else
                {
                    // If no hit, place at a fixed distance from camera
                    PlaceButton(ray.GetPoint(10f));
                }
            }
            
            e.Use();
        }
        else if (e.type == EventType.MouseDown && e.alt)
        {
            // Delete functionality
            Vector2 mousePosition = e.mousePosition;
            Ray ray = HandleUtility.GUIPointToWorldRay(mousePosition);
            RaycastHit hit;
            
            if (Physics.Raycast(ray, out hit))
            {
                GameObject hitObject = hit.collider.gameObject;
                if (hitObject.transform.parent == placer.transform)
                {
                    placer.placedButtons.Remove(hitObject);
                    Undo.DestroyObjectImmediate(hitObject);
                }
            }
            
            e.Use();
        }
        
        if (e.type == EventType.Layout)
            HandleUtility.Repaint();
    }

    private bool TryGetUIPosition(Vector2 mousePosition, out Vector3 worldPosition)
    {
        worldPosition = Vector3.zero;
        
        // Convert screen position to world position
        Camera sceneCamera = SceneView.currentDrawingSceneView.camera;
        if (sceneCamera == null) return false;

        // Get canvas if it exists
        Canvas canvas = placer.GetComponentInParent<Canvas>();
        if (canvas != null)
        {
            // Convert mouse position to canvas space
            Vector2 pos;
            RectTransformUtility.ScreenPointToLocalPointInRectangle(
                canvas.GetComponent<RectTransform>(),
                mousePosition,
                canvas.worldCamera,
                out pos
            );

            // Convert to world space
            worldPosition = canvas.transform.TransformPoint(pos);
            return true;
        }

        return false;
    }

    private void PlaceButton(Vector3 position)
    {
        if (placer.buttonPrefab == null) return;

        GameObject newButton = PrefabUtility.InstantiatePrefab(placer.buttonPrefab) as GameObject;
        if (newButton != null)
        {
            newButton.transform.position = position;
            newButton.transform.SetParent(placer.transform, true);
            newButton.transform.localScale = new Vector3(1.82f, 1.82f, 1.82f);
            placer.placedButtons.Add(newButton);
            
            // Register undo
            Undo.RegisterCreatedObjectUndo(newButton, "Place Button");
        }
    }

    private void CopyButtonPositions()
    {
        StringBuilder positions = new StringBuilder();
        
        // Get all children in order
        List<RectTransform> children = new List<RectTransform>();
        foreach (Transform child in placer.transform)
        {
            RectTransform rectTransform = child.GetComponent<RectTransform>();
            if (rectTransform != null)
            {
                children.Add(rectTransform);
            }
        }
        
        for (int i = 0; i < children.Count; i++)
        {
            // Get the anchored position from RectTransform
            Vector2 anchoredPos = children[i].anchoredPosition;
            
            // Format with semicolon after each coordinate set
            positions.Append($"{anchoredPos.x:0},{anchoredPos.y:0},0;");
        }

        // Remove the last semicolon if exists
        string result = positions.ToString().TrimEnd(';');
        
        // Copy to clipboard
        EditorGUIUtility.systemCopyBuffer = result;
        Debug.Log("Button positions copied! Format: x,y,z;x,y,z;...");
        Debug.Log("Copied positions: " + result);
    }
}

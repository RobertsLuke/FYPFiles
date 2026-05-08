using UnityEngine;
using BezierSolution;

public class SplineButtonSpawner : MonoBehaviour
{
    [Header("References")]
    [SerializeField] private BezierSpline splinePath;
    [SerializeField] private GameObject buttonPrefab;
    
    [Header("Spawn Settings")]
    [SerializeField] private int numberOfButtons = 10;
    [SerializeField] private float yOffset = 0f; // Optional height offset
    [SerializeField] private bool lookForward = true; // Whether buttons should rotate to face the path direction
    
    [Header("Runtime Settings")]
    [SerializeField] private bool spawnOnStart = true;
    
    private GameObject[] spawnedButtons;

    private void Start()
    {
        if (spawnOnStart)
        {
            SpawnButtons();
        }
    }

    public void SpawnButtons()
    {
        // Clear any existing buttons
        ClearButtons();
        
        // Create new array to track spawned buttons
        spawnedButtons = new GameObject[numberOfButtons];
        
        // Calculate spacing
        float spacing = 1f / (numberOfButtons - 1);
        
        // Spawn buttons along the path
        for (int i = 0; i < numberOfButtons; i++)
        {
            float t = i * spacing;
            
            // Get position along spline
            Vector3 position = splinePath.GetPoint(t);
            position.y += yOffset; // Apply height offset if any
            
            // Create the button
            GameObject button = Instantiate(buttonPrefab, position, Quaternion.identity);
            button.transform.SetParent(transform);
            
            // Orient the button if needed
            if (lookForward)
            {
                Vector3 tangent = splinePath.GetTangent(t);
                button.transform.forward = tangent.normalized;
            }
            
            // Store reference
            spawnedButtons[i] = button;
        }
    }

    public void ClearButtons()
    {
        if (spawnedButtons != null)
        {
            foreach (GameObject button in spawnedButtons)
            {
                if (button != null)
                {
                    if (Application.isPlaying)
                    {
                        Destroy(button);
                    }
                    else
                    {
                        DestroyImmediate(button);
                    }
                }
            }
        }
    }

    // Optional: Add button for testing in editor
    [ContextMenu("Test Spawn")]
    private void TestSpawn()
    {
        SpawnButtons();
    }

    private void OnValidate()
    {
        // Ensure we don't try to spawn less than 2 buttons
        if (numberOfButtons < 2)
            numberOfButtons = 2;
    }
}
using UnityEngine;
using System.Collections.Generic;

public class LevelButtonPlacer : MonoBehaviour
{
    public GameObject buttonPrefab;
    
    // This list can be used at runtime if needed
    [HideInInspector]
    public List<GameObject> placedButtons = new List<GameObject>();
}
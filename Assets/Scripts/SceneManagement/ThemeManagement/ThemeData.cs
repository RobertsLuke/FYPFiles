// ThemeData.cs
using UnityEngine;
using System.Collections.Generic;

[CreateAssetMenu(fileName = "New Theme", menuName = "Game/Theme Data")]
public class ThemeData : ScriptableObject
{
    [Header("Theme Info")]
    public string themeName;
    public string themeDescription;

    [Header("Theme Images")]
    [Tooltip("Must have exactly 6 map images")]
    public Sprite[] mapImages = new Sprite[6];

    [Header("Optional Overlays")]
    [Tooltip("Optional overlay images - you can add as many as needed")]
    public OverlayImage[] overlayImages = new OverlayImage[1] { new OverlayImage() };

    [Header("Button Positions")]
    public List<Vector3> buttonPositions = new List<Vector3>();

    [Header("Theme Assets")]
    [Tooltip("Main theme assets prefab - will be parented to ThemeAssets")]
    public GameObject themeAssetsPrefab;
    public GameObject particleSystemsPrefab;
    public GameObject underlayPrefab;
    public GameObject chuPrefab;
    public GameObject pathingSystemPrefab;

    [Header("Level Path")]
    public GameObject pathingParent;
    public LevelPathData levelPathData;

    [System.Serializable]
    public struct OverlayImage
    {
        [Range(0, 5)]
        public int slotIndex;
        public Sprite sprite;
    }

    [Header("Game Scene Assets")]
    public GameObject gameSceneChuPrefab;
    public Sprite gameSceneBackgroundImage;

    private void OnValidate()
    {
        if (mapImages == null || mapImages.Length != 6)
        {
            System.Array.Resize(ref mapImages, 6);
        }
    }
}

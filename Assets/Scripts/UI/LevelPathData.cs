using UnityEngine;
using System.Collections.Generic;

[System.Serializable]
public class PathPoint
{
    public Vector2 position;
    public Vector2 controlPoint1; // Control point for curve before this point
    public Vector2 controlPoint2; // Control point for curve after this point
}

[CreateAssetMenu(fileName = "NewLevelPath", menuName = "Level Map/Path Data")]
public class LevelPathData : ScriptableObject
{
    public List<PathPoint> pathPoints = new List<PathPoint>();
}
using UnityEngine;

[CreateAssetMenu(fileName = "Theme Manager", menuName = "Game/Theme Manager")]
public class ThemeManager : ScriptableObject
{
    [Header("Available Themes")]
    public ThemeData[] availableThemes;

    public ThemeData GetThemeByName(string themeName)
    {
        if (string.IsNullOrEmpty(themeName)) return null;

        foreach (var theme in availableThemes)
        {
            if (theme.themeName.Equals(themeName, System.StringComparison.OrdinalIgnoreCase))
                return theme;
        }
        
        Debug.LogWarning($"Theme not found: {themeName}, returning first available theme");
        return availableThemes.Length > 0 ? availableThemes[0] : null;
    }
}

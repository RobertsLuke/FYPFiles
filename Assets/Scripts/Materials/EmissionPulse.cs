using UnityEngine;

[RequireComponent(typeof(Renderer))]
public class EmissionPulse : MonoBehaviour
{
    [Header("Pulse Settings")]
    [SerializeField] private Color[] colors = { 
        new Color(0f, 1f, 0.125f, 1f),    // Bright green (0, 255, 32)
        new Color(1f, 0.1f, 0.1f, 1f),    // Deep red (255, 25, 25)
        new Color(0.7f, 0f, 0.8f, 1f)     // Rich purple (179, 0, 204)
    };
    [SerializeField] private float transitionSpeed = 1f;
    [SerializeField] private float emissionIntensity = 2f;

    private Material pulseMaterial;
    private int currentColorIndex = 0;
    private float lerp = 0f;

    private void Start()
    {
        // Get all materials from the renderer
        Material[] materials = GetComponent<Renderer>().materials;
        
        // Find the UFOPULSELIGHT material
        foreach (Material mat in materials)
        {
            if (mat.name.Contains("UFOPULSELIGHT"))
            {
                pulseMaterial = mat;
                break;
            }
        }

        if (pulseMaterial != null)
        {
            pulseMaterial.EnableKeyword("_EMISSION");
        }
    }

    private void Update()
    {
        if (pulseMaterial == null) return;

        int nextColorIndex = (currentColorIndex + 1) % colors.Length;
        lerp += Time.deltaTime * transitionSpeed;

        if (lerp >= 1f)
        {
            lerp = 0f;
            currentColorIndex = nextColorIndex;
        }

        Color currentEmission = Color.Lerp(
            colors[currentColorIndex] * emissionIntensity, 
            colors[nextColorIndex] * emissionIntensity, 
            lerp
        );

        pulseMaterial.SetColor("_EmissionColor", currentEmission);
    }

    private void OnDestroy()
    {
        // No need to destroy the material since it's a shared material
    }
}
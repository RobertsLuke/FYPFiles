using UnityEngine;
using UnityEngine.UI;

public class MaterialSway : MonoBehaviour
{
    public float swaySpeed = 1f;
    public float swayAmount = 0.1f;
    private Image image;
    private Material material;

    void Start()
    {
        // Get the UI Image component
        image = GetComponent<Image>();
        
        // Create a new material instance to avoid affecting other UI elements
        material = new Material(image.material);
        image.material = material;
    }

    void Update()
    {
        float offsetX = Mathf.Sin(Time.time * swaySpeed) * swayAmount;
        float offsetY = Mathf.Cos(Time.time * swaySpeed * 0.8f) * swayAmount;
        
        material.mainTextureOffset = new Vector2(offsetX, offsetY);
    }

    void OnDestroy()
    {
        // Clean up the material when the object is destroyed
        if (material != null)
            Destroy(material);
    }
}
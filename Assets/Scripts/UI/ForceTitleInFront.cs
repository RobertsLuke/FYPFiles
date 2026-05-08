using UnityEngine;

[RequireComponent(typeof(SpriteRenderer))]
public class ForceTitleInFront : MonoBehaviour
{
    [SerializeField] private string sortingLayerName = "UI"; // Adjust as needed for your title's sorting layer
    [SerializeField] private int sortingOrder = 10; // Ensure this is higher than the particles' sorting order

    private void Start()
    {
        SpriteRenderer spriteRenderer = GetComponent<SpriteRenderer>();
        if (spriteRenderer != null)
        {
            spriteRenderer.sortingLayerName = sortingLayerName;
            spriteRenderer.sortingOrder = sortingOrder;
        }
        else
        {
            Debug.LogError("SpriteRenderer component not found on the GameObject. Please attach this script to a GameObject with a SpriteRenderer.");
        }
    }
}

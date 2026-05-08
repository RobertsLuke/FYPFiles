using UnityEngine;

[RequireComponent(typeof(ParticleSystemRenderer))]
public class ForceParticlesBehind : MonoBehaviour
{
    [SerializeField] private string sortingLayerName = "UI"; // Adjust as needed
    [SerializeField] private int sortingOrder = 0; // Ensure this is lower than the title's sorting order

    private void Start()
    {
        ParticleSystemRenderer psRenderer = GetComponent<ParticleSystemRenderer>();
        if (psRenderer != null)
        {
            psRenderer.sortingLayerName = sortingLayerName;
            psRenderer.sortingOrder = sortingOrder;
        }
    }
}

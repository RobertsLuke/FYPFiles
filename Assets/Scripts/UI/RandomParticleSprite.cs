using UnityEngine;

public class RandomParticleSprite : MonoBehaviour
{
    public ParticleSystem particleSystem; // Reference to the Particle System
    public Material particleMaterial;     // Material applied to the Particle System
    public Sprite[] spriteArray;          // Array of sprites to choose from

    void Start()
    {
        if (particleSystem == null || particleMaterial == null || spriteArray.Length == 0)
        {
            Debug.LogWarning("Ensure the Particle System, Material, and Sprite Array are set up.");
            return;
        }

        // Randomly select a sprite from the array
        Sprite randomSprite = spriteArray[Random.Range(0, spriteArray.Length)];

        // Apply the sprite's texture to the material
        if (randomSprite != null)
        {
            particleMaterial.mainTexture = randomSprite.texture;
        }
        else
        {
            Debug.LogWarning("Selected sprite is null.");
        }

        // Play the particle system to see the change
        particleSystem.Play();
    }
}

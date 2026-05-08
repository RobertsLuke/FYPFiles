using UnityEngine;
using DG.Tweening;

public class RandomSpriteSpawner : MonoBehaviour
{
    [Header("Sprite Settings")]
    public SpriteRenderer spriteRendererPrefab; // Reference to the Sprite Renderer prefab
    public Sprite[] sprites;                   // Array of fish sprites to spawn

    [Header("Spawn Point Settings")]
    public Transform[] spawnPoints;            // Array of spawn point locations

    [Header("Animation Settings")]
    public float scaleDuration = 1f;           // Duration to scale in and out
    public float maxScale = 1.5f;              // Maximum scale size during animation
    public Ease scaleEase = Ease.InOutQuad;    // Easing type for scaling

    [Header("Delay Settings")]
    [Range(0.5f, 10f)] public float minSpawnDelay = 1f; // Minimum delay before spawning next fish
    [Range(0.5f, 10f)] public float maxSpawnDelay = 3f; // Maximum delay before spawning next fish

    void Start()
    {
        // Start spawning fish
        StartSpawningCycle();
    }

    void StartSpawningCycle()
    {
        // Wait for a random delay and then spawn a fish
        float delay = Random.Range(minSpawnDelay, maxSpawnDelay);
        Invoke(nameof(SpawnRandomFish), delay);
    }

    void SpawnRandomFish()
    {
        // Randomly pick a sprite
        if (sprites.Length == 0 || spawnPoints.Length == 0)
        {
            Debug.LogWarning("No sprites or spawn points set!");
            return;
        }

        Sprite randomSprite = sprites[Random.Range(0, sprites.Length)];

        // Randomly pick a spawn point
        Transform randomSpawnPoint = spawnPoints[Random.Range(0, spawnPoints.Length)];

        // Create a new SpriteRenderer as a child of the spawn point
        SpriteRenderer newSpriteRenderer = Instantiate(spriteRendererPrefab, randomSpawnPoint.position, Quaternion.identity, randomSpawnPoint);
        newSpriteRenderer.sprite = randomSprite;

        // Animate the sprite to scale in and out
        AnimateFish(newSpriteRenderer);
    }

    void AnimateFish(SpriteRenderer spriteRenderer)
    {
        // Start scaling in and then out
        spriteRenderer.transform.localScale = Vector3.zero; // Start with scale 0

        // Scale in
        spriteRenderer.transform.DOScale(maxScale, scaleDuration)
            .SetEase(scaleEase)
            .OnComplete(() =>
            {
                // Scale out after reaching max scale
                spriteRenderer.transform.DOScale(0, scaleDuration)
                    .SetEase(scaleEase)
                    .OnComplete(() =>
                    {
                        // Destroy the sprite after scaling out
                        Destroy(spriteRenderer.gameObject);

                        // Start the next spawn cycle
                        StartSpawningCycle();
                    });
            });
    }
}

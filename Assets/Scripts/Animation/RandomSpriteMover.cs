using UnityEngine;
using DG.Tweening;

public class RandomSpriteMover : MonoBehaviour
{
    [Header("Sprite Settings")]
    public SpriteRenderer spriteRenderer; // Reference to the Sprite Renderer
    public Sprite[] sprites;             // Array of sprites to switch between

    [Header("Target Settings")]
    public Transform[] targets;          // Array of target child objects

    [Header("Animation Settings")]
    public float moveDuration = 2f;      // Duration for moving to the target
    public Ease moveEase = Ease.Linear;  // Ease type for the movement

    [Header("Delay Settings")]
    [Range(0.5f, 10f)] public float minDelay = 1f; // Minimum delay (slider in Inspector)
    [Range(0.5f, 10f)] public float maxDelay = 3f; // Maximum delay (slider in Inspector)

    private Vector3 originalPosition;    // The starting position of the sprite
    private float randomDelay;

    void Start()
    {
        originalPosition = transform.position; // Save the original position
        StartAnimationCycle();                // Start the first animation cycle
    }

    void StartAnimationCycle()
    {
        // Set a random sprite
        if (sprites.Length > 0)
        {
            spriteRenderer.sprite = sprites[Random.Range(0, sprites.Length)];
        }

        // Select a random target
        if (targets.Length > 0)
        {
            Transform randomTarget = targets[Random.Range(0, targets.Length)];
            if (randomTarget != null)
            {
                // Move to the target
                transform.DOMove(randomTarget.position, moveDuration)
                        .SetEase(moveEase)
                        .OnComplete(() => ResetPositionAndWait());
            }
        }
    }

    void ResetPositionAndWait()
    {
        // Reset the position to the original location
        transform.position = originalPosition;

        // Wait for a random delay before starting again
        randomDelay = Random.Range(minDelay, maxDelay);
        Invoke(nameof(StartAnimationCycle), randomDelay);
    }
}

using UnityEngine;

public class RandomParticleEmission : MonoBehaviour
{
    public ParticleSystem particleSystem; // Assign the Particle System in the Inspector
    public float minDelay = 0.1f;         // Minimum delay between emissions
    public float maxDelay = 1f;          // Maximum delay between emissions

    private float timer;
    private float randomDelay;

    void Start()
    {
        SetRandomDelay(); // Set the initial random delay
    }

    void Update()
    {
        timer += Time.deltaTime;

        if (timer >= randomDelay)
        {
            particleSystem.Emit(1); // Emit a single particle
            timer = 0f;             // Reset the timer
            SetRandomDelay();       // Set a new random delay
        }
    }

    // Sets a new random delay between emissions
    private void SetRandomDelay()
    {
        randomDelay = Random.Range(minDelay, maxDelay);
    }
}

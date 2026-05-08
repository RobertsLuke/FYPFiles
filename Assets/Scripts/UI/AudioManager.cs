using UnityEngine;
using TMPro;

public class AudioManager : MonoBehaviour
{
    [SerializeField] private AudioClip backgroundMusic;
    [SerializeField] private TextMeshProUGUI soundButtonText;
    
    private AudioSource audioSource;
    private bool isMuted = true;
    
    private void Start()
    {
        audioSource = gameObject.AddComponent<AudioSource>();
        audioSource.clip = backgroundMusic;
        audioSource.loop = true;
        audioSource.Play();
        audioSource.mute = isMuted;
        UpdateButtonText();
    }
    
    public void ToggleSound()
    {
        isMuted = !isMuted;
        audioSource.mute = isMuted;
        UpdateButtonText();
    }
    
    private void UpdateButtonText()
    {
        soundButtonText.text = isMuted ? "Sound Off" : "Sound On";
    }
}
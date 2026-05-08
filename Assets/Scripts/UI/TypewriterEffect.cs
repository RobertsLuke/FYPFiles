using UnityEngine;
using TMPro;
using DG.Tweening;
using System.Text;
using System.Linq;

public class TypewriterEffect : MonoBehaviour
{
    [SerializeField] private float typingSpeed = 0.05f;
    [SerializeField] private string cursorCharacter = "|";
    [SerializeField] private bool wordMode = false; // Toggle between character and word mode
    
    private TMP_Text textComponent;
    private string targetText;
    private Sequence typeSequence;
    private StringBuilder displayText;
    
    private void Awake()
    {
        textComponent = GetComponent<TMP_Text>();
        displayText = new StringBuilder();
    }
    
    public void TypeText(string text)
    {
        // Kill any existing animation
        if (typeSequence != null && typeSequence.IsPlaying())
        {
            typeSequence.Kill();
        }
        
        targetText = text;
        textComponent.text = "";
        displayText.Clear();
        
        typeSequence = DOTween.Sequence();
        
        if (wordMode)
        {
            // Split text into words and handle word-by-word typing
            string[] words = targetText.Split(' ');
            int currentPosition = 0;
            
            for (int i = 0; i < words.Length; i++)
            {
                int wordIndex = i;
                typeSequence.AppendCallback(() => {
                    if (wordIndex > 0)
                    {
                        displayText.Append(" "); // Add space between words
                    }
                    displayText.Append(words[wordIndex]);
                    textComponent.text = displayText.ToString() + cursorCharacter;
                }).AppendInterval(typingSpeed);
            }
        }
        else
        {
            // Original character-by-character typing
            for (int i = 0; i < targetText.Length; i++)
            {
                int charIndex = i;
                typeSequence.AppendCallback(() => {
                    displayText.Append(targetText[charIndex]);
                    textComponent.text = displayText.ToString() + cursorCharacter;
                }).AppendInterval(typingSpeed);
            }
        }
        
        // Remove cursor at the end
        typeSequence.AppendCallback(() => {
            textComponent.text = targetText;
        });
        
        typeSequence.Play();
    }
    
    public void SetWordMode(bool enabled)
    {
        wordMode = enabled;
    }
    
    private void OnDestroy()
    {
        if (typeSequence != null)
        {
            typeSequence.Kill();
        }
    }
}
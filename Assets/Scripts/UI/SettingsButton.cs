using UnityEngine;
using UnityEngine.UI;
using DG.Tweening;

public class SettingsButton : MonoBehaviour
{
    [Header("Required References")]
    [SerializeField] private GameObject settingsPanel;
    
    [Header("Optional Components")]
    [SerializeField] private ButtonAnimations buttonAnimation;
    [SerializeField] private float animationDuration = 0.25f;
    [SerializeField] private bool debugMode = false;

    private Button settingsButton;
    private bool isPanelOpen = false;

    private void Start()
    {
        // Get the Button component
        settingsButton = GetComponent<Button>();
        if (settingsButton == null)
        {
            Debug.LogError("SettingsButton requires a Button component!");
            return;
        }

        // Check for required references
        if (settingsPanel == null)
        {
            Debug.LogError("Settings panel reference is required!");
            return;
        }

        // Add click listener
        settingsButton.onClick.AddListener(ToggleSettingsPanel);

        // Get ButtonAnimations component if not assigned
        if (buttonAnimation == null)
        {
            buttonAnimation = GetComponent<ButtonAnimations>();
        }

        // Ensure panel starts closed
        settingsPanel.SetActive(false);
        isPanelOpen = false;
    }

public void ToggleSettingsPanel()
{
    if (debugMode) Debug.Log($"Toggling settings panel. Current state: {isPanelOpen}");

    isPanelOpen = !isPanelOpen;

    if (buttonAnimation != null)
    {
        // Play button animation
        if (isPanelOpen)
        {
            buttonAnimation.ScaleInAnimation();
            // Get and trigger panel animation
            if (settingsPanel.TryGetComponent<PanelAnimations>(out var panelAnim))
            {
                panelAnim.ShowPanel();
            }
        }
        else
        {
            // Get and trigger panel hide animation
            if (settingsPanel.TryGetComponent<PanelAnimations>(out var panelAnim))
            {
                panelAnim.HidePanel();
            }
        }
    }
    else
    {
        // No animation, toggle immediately
        settingsPanel.SetActive(isPanelOpen);
    }
}

    private void OnDestroy()
    {
        // Clean up
        if (settingsButton != null)
        {
            settingsButton.onClick.RemoveListener(ToggleSettingsPanel);
        }
        DOTween.Kill(this);
    }
}
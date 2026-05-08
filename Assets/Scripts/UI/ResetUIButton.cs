using UnityEngine;
using UnityEngine.UI;
using DG.Tweening;

[RequireComponent(typeof(Button))]
public class ResetUIButton : MonoBehaviour
{
    [Header("Manager References")]
    [SerializeField] private HomeSceneManager homeSceneManager;

    [Header("UI Elements to Hide")]
    [SerializeField] private GameObject nextThemeButton; 
    [SerializeField] private GameObject prevThemeButton;
    [SerializeField] private GameObject themeSelectionButton;
    [SerializeField] private GameObject resetButton;
    [SerializeField] private GameObject letsGoButton;

    [SerializeField] private bool debugMode = true;
    private Button button;

    private void Awake()
    {
        button = GetComponent<Button>();
        button.onClick.AddListener(OnResetClicked);
        
        if (homeSceneManager == null)
        {
            homeSceneManager = FindFirstObjectByType<HomeSceneManager>();
            if (homeSceneManager == null && debugMode)
            {
                Debug.LogWarning("HomeSceneManager reference not found!");
            }
        }
    }

    private void OnResetClicked()
    {
        if (debugMode) Debug.Log("<color=#ffff00>Resetting UI to initial topic selection state</color>");
        button.interactable = false;

        // Clear the PlayerPrefs first
        // PlayerPrefs.DeleteKey("SelectedTopic");
        // PlayerPrefs.DeleteKey("SelectedTheme");
        // PlayerPrefs.Save();

        // Hide our theme-related buttons first
        bool anyButtonsToHide = false;
        if (nextThemeButton != null && nextThemeButton.activeSelf) { anyButtonsToHide = true; HideButton(nextThemeButton); }
        if (prevThemeButton != null && prevThemeButton.activeSelf) { anyButtonsToHide = true; HideButton(prevThemeButton); }
        if (themeSelectionButton != null && themeSelectionButton.activeSelf) { anyButtonsToHide = true; HideButton(themeSelectionButton); }
        if (resetButton != null && resetButton.activeSelf) { anyButtonsToHide = true; HideButton(resetButton); }
        if (letsGoButton != null && letsGoButton.activeSelf) { anyButtonsToHide = true; HideButton(letsGoButton); }

        // If we had buttons to hide, wait for animation, otherwise do it immediately
        float delay = anyButtonsToHide ? 0.5f : 0f;
        
        DOVirtual.DelayedCall(delay, () => {
            if (homeSceneManager != null)
            {
                homeSceneManager.SetupInitialUI();  // Let HomeSceneManager handle all UI setup
            }
            button.interactable = true;
            if (debugMode) Debug.Log("UI Reset Complete");
        });
    }

    private void HideButton(GameObject buttonObj)
    {
        // ButtonAnimations anim = buttonObj.GetComponent<ButtonAnimations>();
        // if (anim != null)
        // {
        //     anim.ScaleOutAnimation();
        //     DOVirtual.DelayedCall(anim.GetAnimationDuration(), () => {
        //         buttonObj.SetActive(false);
        //     });
        // }
        // else
        // {
        //     buttonObj.SetActive(false);
        // }
        buttonObj.SetActive(false);
    }

    private void OnDestroy()
    {
        if (button != null)
        {
            button.onClick.RemoveListener(OnResetClicked);
        }
        DOTween.Kill(this);
    }
}
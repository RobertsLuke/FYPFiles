using UnityEngine;
using UnityEngine.UI;
using System;
using DG.Tweening;
using YVTC.Managers;
using Firebase.Auth;

[RequireComponent(typeof(Button))]
public class TopicConfirmationButton : MonoBehaviour
{
    [Header("References")]
    [SerializeField] private PanelAnimations panelAnimations;
    [SerializeField] private TopicSelectionPanelController panelController;
    [SerializeField] private TopicSelectionManager topicSelectionManager;
    [SerializeField] private ThemeSelection themeManager;
    [SerializeField] private GameObject orText;
    [SerializeField] private GameObject pickTopicButton;    // New reference
    [SerializeField] private GameObject continueButton;     // New reference

    [Header("Management References")]
    [SerializeField] private GameObject chuManagement;

    [Header("Restart Button Reference")]
    [SerializeField] private GameObject restartButton;

    [Header("Theme Button References")]
    [SerializeField] private GameObject nextThemeButton;
    [SerializeField] private GameObject prevThemeButton;
    [SerializeField] private GameObject themeSelectionButton;

    [Header("Debug")]
    [SerializeField] private bool debugMode = true;

    private Button button;
    private const string SELECTED_TOPIC_KEY = "SelectedTopic";
    private bool isSyncing = false;

    public event Action<string> OnTopicConfirmed;

    private void Awake()
    {
        button = GetComponent<Button>();
        if (button == null)
        {
            button = gameObject.AddComponent<Button>();
            Debug.LogWarning("Button component was missing and has been added automatically");
        }

        button.onClick.AddListener(OnConfirmClicked);

        if (panelAnimations == null || panelController == null || topicSelectionManager == null)
        {
            Transform parent = transform.parent;
            while (parent != null)
            {
                if (panelAnimations == null)
                    panelAnimations = parent.GetComponent<PanelAnimations>();
                if (panelController == null)
                    panelController = parent.GetComponent<TopicSelectionPanelController>();
                if (topicSelectionManager == null)
                    topicSelectionManager = parent.GetComponent<TopicSelectionManager>();
                
                if (panelAnimations != null && panelController != null && topicSelectionManager != null)
                    break;
                    
                parent = parent.parent;
            }
        }

        SetThemeButtonsActive(false);

        if (debugMode)
        {
            Debug.Log($"<color=#ffff00>TopicConfirmationButton Setup:</color>");
            Debug.Log($"Button component found/added: {button != null}");
            Debug.Log($"Button onClick listeners: {button.onClick.GetPersistentEventCount()}");
            Debug.Log($"PanelAnimations found: {panelAnimations != null}");
            Debug.Log($"PanelController found: {panelController != null}");
            Debug.Log($"TopicSelectionManager found: {topicSelectionManager != null}");
            Debug.Log($"Theme Manager found: {themeManager != null}");
            Debug.Log($"Pick Topic Button found: {pickTopicButton != null}");
            Debug.Log($"Continue Button found: {continueButton != null}");
            Debug.Log($"Next Theme Button found: {nextThemeButton != null}");
            Debug.Log($"Prev Theme Button found: {prevThemeButton != null}");
            Debug.Log($"Theme Selection Button found: {themeSelectionButton != null}");
        }
    }

    private async void OnConfirmClicked()
    {
        // Disable topic selection UI elements first
        DisableTopicSelectionUI();
        
        if (isSyncing || topicSelectionManager == null) return;

        if (debugMode) Debug.Log("<color=#ffff00>Confirm button CLICKED!</color>");

        // Get all selected study sets from LocalStorageManager
        var selectedTopics = LocalStorageManager.Instance.GetSelectedTopics();
        
        if (debugMode) Debug.Log($"Retrieved {selectedTopics?.Count ?? 0} selected topics from LocalStorage");

        if (selectedTopics == null || selectedTopics.Count == 0)
        {
            if (debugMode) Debug.LogWarning("No topics selected! Please select topics before confirming.");
            return;
        }

        isSyncing = true;
        button.interactable = false;
        string userId = FirebaseAuth.DefaultInstance.CurrentUser?.UserId;
        
        try
        {
            if (debugMode) Debug.Log($"Checking for pending changes... HasPendingChanges: {topicSelectionManager.HasPendingChanges()}");

            if (topicSelectionManager.HasPendingChanges())
            {
                if (debugMode) Debug.Log($"Found pending changes, getting changes list...");
                var changes = topicSelectionManager.GetPendingChanges();
                if (debugMode) Debug.Log($"Got {changes.Count} pending changes to sync");

                if (string.IsNullOrEmpty(userId))
                {
                    Debug.LogError("No user ID found when trying to sync changes");
                    return;
                }

                if (debugMode) Debug.Log($"Starting Firebase sync for user: {userId}");
                await LocalStorageManager.Instance.UpdateFirestoreWithPendingChanges(userId, changes);
                if (debugMode) Debug.Log("Firebase sync completed successfully");

                topicSelectionManager.ClearPendingChanges();
                if (debugMode) Debug.Log("Cleared pending changes");
            }
            else
            {
                if (debugMode) Debug.Log("No pending changes found to sync");
            }

            if (panelAnimations != null)
            {
                if (debugMode) Debug.Log("Calling HidePanel on PanelAnimations");
                panelAnimations.HideWithScale();
                
                float animationDuration = 0.5f;
                DOVirtual.DelayedCall(animationDuration, () => {
                    ShowThemeButtons();
                });
            }
            else
            {
                if (debugMode) Debug.LogError("PanelAnimations component not found!");
                ShowThemeButtons();
            }

            // If any topics were selected, invoke the event with the first topic ID
            if (selectedTopics.Count > 0)
            {
                OnTopicConfirmed?.Invoke(selectedTopics[0].categoryId);
            }
        }
        catch (Exception e)
        {
            Debug.LogError($"Error during confirmation: {e.Message}\nStack trace: {e.StackTrace}");
        }
        finally
        {
            isSyncing = false;
            button.interactable = true;
        }
    }

    private void DisableTopicSelectionUI()
    {
        if (debugMode) Debug.Log("<color=#ffff00>Disabling Topic Selection UI</color>");
        
        if (orText != null) orText.SetActive(false);
        if (pickTopicButton != null) pickTopicButton.SetActive(false);
        if (continueButton != null) continueButton.SetActive(false);
    }

    private void ShowThemeButtons()
    {
        if (debugMode) Debug.Log("<color=#00ffff>Showing Theme Buttons</color>");
        
        SetThemeButtonsActive(true);

        AnimateButtonIn(nextThemeButton);
        AnimateButtonIn(prevThemeButton);
        AnimateButtonIn(themeSelectionButton);
        AnimateButtonIn(restartButton);

        if (themeManager != null)
        {
            themeManager.InitializeFirstTheme();
        }
    }

    private void AnimateButtonIn(GameObject buttonObj)
    {
        if (buttonObj != null)
        {
            ButtonAnimations anim = buttonObj.GetComponent<ButtonAnimations>();
            if (anim != null)
            {
                anim.ScaleInAnimation();
            }
        }
    }

    private void SetThemeButtonsActive(bool active)
    {
        if (nextThemeButton != null) nextThemeButton.SetActive(active);
        if (prevThemeButton != null) prevThemeButton.SetActive(active);
        if (themeSelectionButton != null) themeSelectionButton.SetActive(active);
        if (restartButton != null) restartButton.SetActive(active);
    }

    public void HideThemeButtons(Action onComplete = null)
    {
        if (debugMode) Debug.Log("<color=#00ffff>Hiding Theme Buttons</color>");

        // Create a counter to track when all animations are complete
        int buttonsToAnimate = 0;
        int animationsCompleted = 0;

        // Function to handle when each animation completes
        void OnAnimationComplete()
        {
            animationsCompleted++;
            if (animationsCompleted >= buttonsToAnimate)
            {
                SetThemeButtonsActive(false);
                onComplete?.Invoke();
            }
        }

        // Animate out each button if it exists and is active
        if (nextThemeButton != null && nextThemeButton.activeSelf)
        {
            buttonsToAnimate++;
            AnimateButtonOut(nextThemeButton, OnAnimationComplete);
        }

        if (prevThemeButton != null && prevThemeButton.activeSelf)
        {
            buttonsToAnimate++;
            AnimateButtonOut(prevThemeButton, OnAnimationComplete);
        }

        if (themeSelectionButton != null && themeSelectionButton.activeSelf)
        {
            buttonsToAnimate++;
            AnimateButtonOut(themeSelectionButton, OnAnimationComplete);
        }

        if (restartButton != null && restartButton.activeSelf)
        {
            buttonsToAnimate++;
            AnimateButtonOut(restartButton, OnAnimationComplete);
        }

        // If no buttons needed animation, complete immediately
        if (buttonsToAnimate == 0)
        {
            SetThemeButtonsActive(false);
            onComplete?.Invoke();
        }
    }

    private void AnimateButtonOut(GameObject buttonObj, Action onComplete)
    {
        if (buttonObj != null)
        {
            ButtonAnimations anim = buttonObj.GetComponent<ButtonAnimations>();
            if (anim != null)
            {
                anim.ScaleOutAnimation();
                DOVirtual.DelayedCall(anim.GetAnimationDuration(), () => {
                    onComplete?.Invoke();
                });
            }
            else
            {
                onComplete?.Invoke();
            }
        }
        else
        {
            onComplete?.Invoke();
        }
    }

    public void OnRestartClicked()
    {
        if (debugMode) Debug.Log("<color=#00ffff>Restart button clicked</color>");
        
        // Disable the restart button immediately to prevent double-clicks
        if (restartButton != null)
        {
            restartButton.GetComponent<Button>().interactable = false;
        }

        // Deactivate all children of ChuManagement
        if (chuManagement != null)
        {
            foreach (Transform child in chuManagement.transform)
            {
                child.gameObject.SetActive(false);
            }
        }
        else
        {
            Debug.LogWarning("ChuManagement reference is missing!");
        }

        // Hide all theme buttons first, then reset UI
        HideThemeButtons(() => {
            // Find and call UIReset on HomeSceneManager
            var homeManager = FindFirstObjectByType<HomeSceneManager>();
            if (homeManager != null)
            {
                homeManager.UIReset();
            }
            else
            {
                Debug.LogError("HomeSceneManager not found!");
            }
            
            // Re-enable the restart button for next time
            if (restartButton != null)
            {
                restartButton.GetComponent<Button>().interactable = true;
            }
        });
    }

    private void OnValidate()
    {
        if (panelAnimations == null)
            panelAnimations = GetComponentInParent<PanelAnimations>();
        if (panelController == null)
            panelController = GetComponentInParent<TopicSelectionPanelController>();
        if (topicSelectionManager == null)
            topicSelectionManager = GetComponentInParent<TopicSelectionManager>();
    }

#if UNITY_EDITOR
    private void Reset()
    {
        OnValidate();
    }
#endif

    private void OnDestroy()
    {
        if (button != null)
        {
            button.onClick.RemoveListener(OnConfirmClicked);
        }
    }
}
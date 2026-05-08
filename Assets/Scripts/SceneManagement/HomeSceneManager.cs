using UnityEngine;
using UnityEngine.UI;
using System;
using DG.Tweening;
using UnityEngine.SceneManagement;
using YVTC.Managers;
using Firebase.Auth;

public class HomeSceneManager : MonoBehaviour
{
    [Header("Button References")]
    [SerializeField] private GameObject loginButton;
    [SerializeField] private GameObject tryMeButton;
    [SerializeField] private GameObject letsGoButton;
    [SerializeField] private GameObject pickTopicButton;
    [SerializeField] private GameObject suggestTopicButton;
    [SerializeField] private GameObject topicSelectionPanel;
    [SerializeField] private GameObject pickThemeButton;
    [SerializeField] private GameObject nextThemeButton;
    [SerializeField] private GameObject prevThemeButton;
    [SerializeField] private GameObject chuManagement;
    [SerializeField] private GameObject restartButton;
    [SerializeField] private GameObject resetButton;
    [SerializeField] private GameObject orText;
    private bool isShowingTopicButtons = false;

    [Header("Scene Management")]
    [SerializeField] private string levelSceneName = "LevelScene";

    [Header("Optional Settings")]
    [SerializeField] private bool debugMode = false;

    // Cache ButtonAnimations components
    private ButtonAnimations loginAnim;
    private ButtonAnimations tryMeAnim;
    private ButtonAnimations letsGoAnim;
    private ButtonAnimations pickTopicAnim;
    private ButtonAnimations suggestTopicAnim;
    private ButtonAnimations topicPanelAnim;
    private ButtonAnimations pickThemeAnim;
    private ButtonAnimations resetAnim;
    private ButtonAnimations orTextAnim;

    private TopicSelectionPanelController panelController;
    private bool hasCachedData;

    private void Awake()
    {
        hasCachedData = CheckForCachedData();
    }

    private void Start()
    {
        CacheAnimationComponents();
        SetupInitialUI();
    }

    private bool CheckForCachedData()
    {
        var selectedTopics = LocalStorageManager.Instance.GetSelectedTopics();
        var hasCache = selectedTopics != null && selectedTopics.Count > 0;
        if (debugMode) Debug.Log($"Cache check result: {hasCache}");
        return hasCache;
    }

    private void CacheAnimationComponents()
    {
        if (loginButton != null)
        {
            loginAnim = loginButton.GetComponent<ButtonAnimations>();
            Button btn = loginButton.GetComponent<Button>();
            if (btn != null) btn.onClick.AddListener(OnLoginClicked);
        }

        if (tryMeButton != null)
        {
            tryMeAnim = tryMeButton.GetComponent<ButtonAnimations>();
            Button btn = tryMeButton.GetComponent<Button>();
            if (btn != null) btn.onClick.AddListener(OnTryMeClicked);
        }

        if (letsGoButton != null)
        {
            letsGoAnim = letsGoButton.GetComponent<ButtonAnimations>();
            Button btn = letsGoButton.GetComponent<Button>();
            if (btn != null) btn.onClick.AddListener(OnLetsGoClicked);
        }

        if (pickTopicButton != null)
        {
            pickTopicAnim = pickTopicButton.GetComponent<ButtonAnimations>();
            Button btn = pickTopicButton.GetComponent<Button>();
            if (btn != null) btn.onClick.AddListener(OnPickTopicClicked);
        }

        if (suggestTopicButton != null)
        {
            suggestTopicAnim = suggestTopicButton.GetComponent<ButtonAnimations>();
            Button btn = suggestTopicButton.GetComponent<Button>();
            if (btn != null) btn.onClick.AddListener(OnSuggestTopicClicked);
        }

        if (topicSelectionPanel != null)
        {
            topicPanelAnim = topicSelectionPanel.GetComponent<ButtonAnimations>();
            panelController = topicSelectionPanel.GetComponent<TopicSelectionPanelController>();
        }

        if (pickThemeButton != null)
        {
            pickThemeAnim = pickThemeButton.GetComponent<ButtonAnimations>();
            Button btn = pickThemeButton.GetComponent<Button>();
            if (btn != null) btn.onClick.AddListener(OnPickThemeClicked);
        }

        if (resetButton != null)
        {
            resetAnim = resetButton.GetComponent<ButtonAnimations>();
            Button btn = resetButton.GetComponent<Button>();
            if (btn != null) btn.onClick.AddListener(OnResetClicked);
        }

        if (orText != null)
        {
            orTextAnim = orText.GetComponent<ButtonAnimations>();
        }
    }

public void SetupInitialUI()
{
    // First, hide all panels/buttons that should always start hidden
    if (topicSelectionPanel != null) topicSelectionPanel.SetActive(false);
    if (pickThemeButton != null) pickThemeButton.SetActive(false);

    // Check if user is already logged in via Firebase
    if (Firebase.Auth.FirebaseAuth.DefaultInstance.CurrentUser != null)
    {
        if (debugMode) Debug.Log("User is logged in, showing topic buttons");
        
        // Hide login-related UI
        if (loginButton != null) loginButton.SetActive(false);
        if (tryMeButton != null) tryMeButton.SetActive(false);
        if (letsGoButton != null) letsGoButton.SetActive(false);
        if (resetButton != null) resetButton.SetActive(false);
        if (orText != null) orText.SetActive(true);

        // Show topic buttons immediately since user is logged in
        ShowTopicButtons();
    }
    else 
    {
        if (debugMode) Debug.Log("No user logged in, showing login flow");
        
        // Hide topic selection buttons
        if (pickTopicButton != null) pickTopicButton.SetActive(false);
        if (suggestTopicButton != null) suggestTopicButton.SetActive(false);

        // Show login flow
        if (loginButton != null)
        {
            loginButton.SetActive(true);
            loginAnim?.ScaleInAnimation();
        }

        if (tryMeButton != null)
        {
            tryMeButton.SetActive(true);
            tryMeAnim?.ScaleInAnimation();
        }

        if (letsGoButton != null) letsGoButton.SetActive(false);
        if (resetButton != null) resetButton.SetActive(false);
    }
}

    public void OnLoginClicked()
    {
        if (debugMode) Debug.Log("Login clicked");
        // TODO: Implement login popup logic
    }

    public void OnTryMeClicked()
    {
        if (debugMode) Debug.Log("Try Me clicked");

        HideButton(loginButton, loginAnim);
        HideButton(tryMeButton, tryMeAnim, () =>
        {
            if (letsGoButton != null)
            {
                letsGoButton.SetActive(true);
                letsGoAnim?.ScaleInAnimation();
            }

            // if (resetButton != null && hasCachedData)
            // {
            //     resetButton.SetActive(true);
            //     resetAnim?.ScaleInAnimation();
            // }

            // if (orText != null && hasCachedData)
            // {
            //     orText.SetActive(true);
            //     orTextAnim?.ScaleInAnimation();
            // }
        });
    }

    public void OnLetsGoClicked()
    {
        if (isResetting)
        {
            if (debugMode) Debug.Log("Ignoring Let's Go click during reset");
            return;
        }

        if (debugMode) Debug.Log("Let's Go clicked");

        if (hasCachedData)
        {
            LoadLevelScene();
        }
        else
        {
            if (letsGoAnim != null)
            {
                letsGoAnim.ScaleOutAnimation();

                DOVirtual.DelayedCall(letsGoAnim.GetAnimationDuration(), () => {
                    letsGoButton.SetActive(false);
                    ShowTopicButtons();
                });
            }
            else
            {
                letsGoButton.SetActive(false);
                ShowTopicButtons();
            }
        }
    }

    private bool isResetting = false;

    public void OnResetClicked()
    {
        if (debugMode) Debug.Log("Reset clicked");

        isResetting = true;

        LocalStorageManager.Instance.ClearAllData();
        hasCachedData = false;

        if (letsGoButton != null)
        {
            letsGoAnim?.ScaleOutAnimation();
            DOVirtual.DelayedCall(letsGoAnim?.GetAnimationDuration() ?? 0, () => {
                letsGoButton.SetActive(false);
            });
        }

        if (resetButton != null)
        {
            resetAnim?.ScaleOutAnimation();
            DOVirtual.DelayedCall(resetAnim?.GetAnimationDuration() ?? 0, () => {
                resetButton.SetActive(false);
            });
        }

        if (orText != null)
        {
            orTextAnim?.ScaleOutAnimation();
            DOVirtual.DelayedCall(orTextAnim?.GetAnimationDuration() ?? 0, () => {
                orText.SetActive(false);
            });
        }

        float maxDelay = Mathf.Max(
            letsGoAnim?.GetAnimationDuration() ?? 0,
            resetAnim?.GetAnimationDuration() ?? 0,
            orTextAnim?.GetAnimationDuration() ?? 0
        );

        DOVirtual.DelayedCall(maxDelay + 0.1f, () => {
            ShowTopicButtons();
            isResetting = false;
        });
    }

    private void LoadLevelScene()
    {
        if (debugMode) Debug.Log("Loading level scene");
        SceneManager.LoadScene(levelSceneName);
    }

   public void ShowTopicButtons()
{
    if (isShowingTopicButtons) return;  // Prevent multiple concurrent calls
    isShowingTopicButtons = true;

    if (pickTopicButton != null)
    {
        pickTopicButton.SetActive(true);
        if (pickTopicAnim != null)
        {
            pickTopicAnim.ScaleInAnimation();
        }
    }

    if (suggestTopicButton != null)
    {
        suggestTopicButton.SetActive(true);
        if (suggestTopicAnim != null)
        {
            suggestTopicAnim.ScaleInAnimation();
        }
    }

    // Reset the flag after a delay that's longer than all animations
    DOVirtual.DelayedCall(0.5f, () => {
        isShowingTopicButtons = false;
    });
}

public void ShowTopicSelectionPanel(bool show)
{
    if (debugMode) Debug.Log($"Toggle topic selection panel. Show: {show}");

    if (topicSelectionPanel != null)
    {
        if (show)
        {
            topicSelectionPanel.SetActive(true);
            if (panelController != null)
            {
                panelController.OnPanelConfirmed += OnTopicSelectionConfirmed;
                panelController.SetMode(true);  // or whatever mode you want
            }
            if (topicPanelAnim != null)
            {
                // topicPanelAnim.ScaleInAnimation();
            }
        }
        else
        {
            if (topicPanelAnim != null)
            {
                topicPanelAnim.ScaleOutAnimation();
                DOVirtual.DelayedCall(topicPanelAnim.GetAnimationDuration(), () => {
                    topicSelectionPanel.SetActive(false);
                });
            }
            else
            {
                topicSelectionPanel.SetActive(false);
            }
        }
    }
}

    private void OnTopicSelectionConfirmed()
    {
        if (panelController != null)
        {
            panelController.OnPanelConfirmed -= OnTopicSelectionConfirmed;
        }

        if (topicPanelAnim != null)
        {
            topicPanelAnim.ScaleOutAnimation();
            DOVirtual.DelayedCall(topicPanelAnim.GetAnimationDuration(), () => {
                topicSelectionPanel.SetActive(false);
                ShowPickThemeButton();
                HideTopicButtons();
            });
        }
        else
        {
            topicSelectionPanel.SetActive(false);
            ShowPickThemeButton();
            HideTopicButtons();
        }
    }

public void UIReset()
{
   if (debugMode) Debug.Log("Resetting UI state");

   // First, let's make sure any ongoing animations are stopped
   DOTween.Kill(this);
   isResetting = true;

   // Hide theme navigation buttons
   if (nextThemeButton != null) nextThemeButton.SetActive(false);
   if (prevThemeButton != null) prevThemeButton.SetActive(false);

   // Deactivate all ChuManagement children
   if (chuManagement != null)
   {
       foreach (Transform child in chuManagement.transform)
       {
           child.gameObject.SetActive(false);
       }
   }

   // Hide everything first to ensure clean state
   if (loginButton != null) loginButton.SetActive(false);
   if (tryMeButton != null) tryMeButton.SetActive(false);
   if (letsGoButton != null) letsGoButton.SetActive(false);
   if (pickTopicButton != null) pickTopicButton.SetActive(false);
   if (suggestTopicButton != null) suggestTopicButton.SetActive(false);
   if (topicSelectionPanel != null) topicSelectionPanel.SetActive(false);
   if (pickThemeButton != null) pickThemeButton.SetActive(false);
   if (resetButton != null) resetButton.SetActive(false);
   if (orText != null) orText.SetActive(false);
   if (restartButton != null) restartButton.SetActive(false);

   // Small delay to ensure all hide animations complete
   DOVirtual.DelayedCall(0.1f, () => {
       // Recheck cached data
       hasCachedData = CheckForCachedData();
       
       // Instead of calling SetupInitialUI which might trigger multiple shows,
       // we'll handle the setup directly here
       if (Firebase.Auth.FirebaseAuth.DefaultInstance.CurrentUser != null)
       {
           if (debugMode) Debug.Log("User is logged in, showing topic buttons");
           ShowTopicButtons();
           if (orText != null) orText.SetActive(true);
       }
       else 
       {
           if (debugMode) Debug.Log("No user logged in, showing login flow");
           if (loginButton != null)
           {
               loginButton.SetActive(true);
               loginAnim?.ScaleInAnimation();
           }
           if (tryMeButton != null)
           {
               tryMeButton.SetActive(true);
               tryMeAnim?.ScaleInAnimation();
           }
       }
       
       isResetting = false;
   });
}
    private void ShowPickThemeButton()
    {
        if (pickThemeButton != null)
        {
            pickThemeButton.SetActive(true);
            if (pickThemeAnim != null)
            {
                pickThemeAnim.ScaleInAnimation();
            }
        }
    }

    public void OnPickThemeClicked()
    {
        if (debugMode) Debug.Log("Pick Theme clicked");
        // TODO: Implement theme selection logic
    }

    private void HideButton(GameObject button, ButtonAnimations anim, Action onComplete = null)
    {
        if (anim != null)
        {
            anim.ScaleOutAnimation();
            DOVirtual.DelayedCall(anim.GetAnimationDuration(), () => {
                button.SetActive(false);
                onComplete?.Invoke();
            });
        }
        else
        {
            button.SetActive(false);
            onComplete?.Invoke();
        }
    }

    public void HideTopicButtons(Action onComplete = null)
    {
        HideButton(pickTopicButton, pickTopicAnim, null);
        HideButton(suggestTopicButton, suggestTopicAnim, onComplete);
    }

    public void OnPickTopicClicked()
    {
        if (debugMode) Debug.Log("Pick Topic clicked");
        ShowTopicSelectionPanel(true);
    }

    public void OnSuggestTopicClicked()
    {
        if (debugMode) Debug.Log("Suggest Topic clicked");
        ShowTopicSelectionPanel(false);
    }

    private void OnDestroy()
    {
        if (loginButton != null)
        {
            Button btn = loginButton.GetComponent<Button>();
            if (btn != null) btn.onClick.RemoveListener(OnLoginClicked);
        }

        if (tryMeButton != null)
        {
            Button btn = tryMeButton.GetComponent<Button>();
            if (btn != null) btn.onClick.RemoveListener(OnTryMeClicked);
        }

        if (letsGoButton != null)
        {
            Button btn = letsGoButton.GetComponent<Button>();
            if (btn != null) btn.onClick.RemoveListener(OnLetsGoClicked);
        }

        if (pickTopicButton != null)
        {
            Button btn = pickTopicButton.GetComponent<Button>();
            if (btn != null) btn.onClick.RemoveListener(OnPickTopicClicked);
        }

        if (suggestTopicButton != null)
        {
            Button btn = suggestTopicButton.GetComponent<Button>();
            if (btn != null) btn.onClick.RemoveListener(OnSuggestTopicClicked);
        }

        if (pickThemeButton != null)
        {
            Button btn = pickThemeButton.GetComponent<Button>();
            if (btn != null) btn.onClick.RemoveListener(OnPickThemeClicked);
        }

        if (resetButton != null)
        {
            Button btn = resetButton.GetComponent<Button>();
            if (btn != null) btn.onClick.RemoveListener(OnResetClicked);
        }

        if (panelController != null)
        {
            panelController.OnPanelConfirmed -= OnTopicSelectionConfirmed;
        }

        DOTween.Kill(this);
    }
}

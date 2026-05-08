using UnityEngine;
using System;
using System.Collections.Generic;

public class UIStateManager : MonoBehaviour
{
    [Header("Authentication UI")]
    [SerializeField] private GameObject loginButton;
    [SerializeField] private GameObject tryMeButton;
    [SerializeField] private GameObject letsGoButton;
    [SerializeField] private GameObject orText;

    [Header("Topic Selection UI")]
    [SerializeField] private GameObject pickTopicButton;
    [SerializeField] private GameObject suggestTopicButton;
    [SerializeField] private GameObject topicSelectionPanel;
    [SerializeField] private GameObject pickThemeButton;
    [SerializeField] private GameObject resetButton;

    [SerializeField] private bool debugMode = false;

    // Define possible UI states
    public enum UIState
    {
        Initial,
        LoggedIn,
        TryMeFlow,
        TopicSelection,
        TopicPanel,
        ThemeSelection
    }

    private UIState currentState;
    private Dictionary<GameObject, ButtonAnimations> animationComponents = new Dictionary<GameObject, ButtonAnimations>();

    private void Awake()
    {
        CacheAnimationComponents();
    }

    private void CacheAnimationComponents()
    {
        // Create a list of all UI elements to cache
        GameObject[] uiElements = new GameObject[]
        {
            loginButton, tryMeButton, letsGoButton, orText,
            pickTopicButton, suggestTopicButton, topicSelectionPanel,
            pickThemeButton, resetButton
        };

        // Cache ButtonAnimations components
        foreach (var element in uiElements)
        {
            if (element != null)
            {
                var anim = element.GetComponent<ButtonAnimations>();
                if (anim != null)
                {
                    animationComponents[element] = anim;
                }
            }
        }
    }

    public void SetState(UIState newState, bool animate = true)
    {
        if (debugMode) Debug.Log($"Changing UI state from {currentState} to {newState}");
        
        currentState = newState;
        UpdateUIForState(animate);
    }

    private void UpdateUIForState(bool animate)
    {
        switch (currentState)
        {
            case UIState.Initial:
                SetupInitialState(animate);
                break;
            case UIState.LoggedIn:
                SetupLoggedInState(animate);
                break;
            case UIState.TryMeFlow:
                SetupTryMeState(animate);
                break;
            case UIState.TopicSelection:
                SetupTopicSelectionState(animate);
                break;
            case UIState.TopicPanel:
                SetupTopicPanelState(animate);
                break;
            case UIState.ThemeSelection:
                SetupThemeSelectionState(animate);
                break;
        }
    }

    private void SetupInitialState(bool animate)
    {
        SetActiveWithAnimation(loginButton, true, animate);
        SetActiveWithAnimation(tryMeButton, true, animate);
        SetActiveWithAnimation(letsGoButton, false, animate);
        SetActiveWithAnimation(orText, false, animate);
        SetActiveWithAnimation(pickTopicButton, false, animate);
        SetActiveWithAnimation(suggestTopicButton, false, animate);
        SetActiveWithAnimation(topicSelectionPanel, false, animate);
        SetActiveWithAnimation(pickThemeButton, false, animate);
        SetActiveWithAnimation(resetButton, false, animate);
    }

    private void SetupLoggedInState(bool animate)
    {
        SetActiveWithAnimation(loginButton, false, animate);
        SetActiveWithAnimation(tryMeButton, false, animate);
        SetActiveWithAnimation(letsGoButton, false, animate);
        SetActiveWithAnimation(orText, true, animate);
        SetActiveWithAnimation(pickTopicButton, true, animate);
        SetActiveWithAnimation(suggestTopicButton, true, animate);
        SetActiveWithAnimation(topicSelectionPanel, false, animate);
        SetActiveWithAnimation(pickThemeButton, false, animate);
        SetActiveWithAnimation(resetButton, false, animate);
    }

    private void SetupTryMeState(bool animate)
    {
        SetActiveWithAnimation(loginButton, false, animate);
        SetActiveWithAnimation(tryMeButton, false, animate);
        SetActiveWithAnimation(letsGoButton, true, animate);
        SetActiveWithAnimation(orText, false, animate);
        SetActiveWithAnimation(pickTopicButton, false, animate);
        SetActiveWithAnimation(suggestTopicButton, false, animate);
        SetActiveWithAnimation(topicSelectionPanel, false, animate);
        SetActiveWithAnimation(pickThemeButton, false, animate);
        SetActiveWithAnimation(resetButton, true, animate);
    }

    private void SetupTopicSelectionState(bool animate)
    {
        SetActiveWithAnimation(loginButton, false, animate);
        SetActiveWithAnimation(tryMeButton, false, animate);
        SetActiveWithAnimation(letsGoButton, false, animate);
        SetActiveWithAnimation(orText, false, animate);
        SetActiveWithAnimation(pickTopicButton, true, animate);
        SetActiveWithAnimation(suggestTopicButton, true, animate);
        SetActiveWithAnimation(topicSelectionPanel, false, animate);
        SetActiveWithAnimation(pickThemeButton, false, animate);
        SetActiveWithAnimation(resetButton, false, animate);
    }

    private void SetupTopicPanelState(bool animate)
    {
        SetActiveWithAnimation(loginButton, false, animate);
        SetActiveWithAnimation(tryMeButton, false, animate);
        SetActiveWithAnimation(letsGoButton, false, animate);
        SetActiveWithAnimation(orText, false, animate);
        SetActiveWithAnimation(pickTopicButton, false, animate);
        SetActiveWithAnimation(suggestTopicButton, false, animate);
        SetActiveWithAnimation(topicSelectionPanel, true, animate);
        SetActiveWithAnimation(pickThemeButton, false, animate);
        SetActiveWithAnimation(resetButton, false, animate);
    }

    private void SetupThemeSelectionState(bool animate)
    {
        SetActiveWithAnimation(loginButton, false, animate);
        SetActiveWithAnimation(tryMeButton, false, animate);
        SetActiveWithAnimation(letsGoButton, false, animate);
        SetActiveWithAnimation(orText, false, animate);
        SetActiveWithAnimation(pickTopicButton, false, animate);
        SetActiveWithAnimation(suggestTopicButton, false, animate);
        SetActiveWithAnimation(topicSelectionPanel, false, animate);
        SetActiveWithAnimation(pickThemeButton, true, animate);
        SetActiveWithAnimation(resetButton, false, animate);
    }

    private void SetActiveWithAnimation(GameObject obj, bool active, bool animate)
    {
        if (obj == null) return;

        if (active)
        {
            obj.SetActive(true);
            if (animate && animationComponents.TryGetValue(obj, out ButtonAnimations anim))
            {
                anim.ScaleInAnimation();
            }
        }
        else
        {
            if (animate && animationComponents.TryGetValue(obj, out ButtonAnimations anim))
            {
                anim.ScaleOutAnimation();
                // Object will be deactivated after animation completes in ButtonAnimations
            }
            else
            {
                obj.SetActive(false);
            }
        }
    }

    public UIState GetCurrentState()
    {
        return currentState;
    }
}
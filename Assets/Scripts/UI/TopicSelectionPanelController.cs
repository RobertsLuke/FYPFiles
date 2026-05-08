using UnityEngine;
using UnityEngine.UI;
using System;
using DG.Tweening;

public class TopicSelectionPanelController : MonoBehaviour
{
    [SerializeField] private GameObject pickThemeButton;
    [SerializeField] private TopicConfirmationButton confirmButton;
    [SerializeField] private PanelAnimations panelAnimations;

    private bool isPickingMode;
    private HomeSceneManager homeSceneManager;
    private TopicSelectionManager topicManager;

    public event Action OnPanelConfirmed;

    private void Awake()
    {
        homeSceneManager = UnityEngine.Object.FindFirstObjectByType<HomeSceneManager>();
        topicManager = UnityEngine.Object.FindFirstObjectByType<TopicSelectionManager>();
        
        if (confirmButton != null)
        {
            confirmButton.OnTopicConfirmed += HandleTopicConfirmed;
        }

        if (pickThemeButton != null)
        {
            pickThemeButton.SetActive(false);
        }

        if (panelAnimations == null)
        {
            panelAnimations = GetComponent<PanelAnimations>();
        }
    }

public async void ShowPanel()
{
    if (topicManager == null)
    {
        topicManager = UnityEngine.Object.FindFirstObjectByType<TopicSelectionManager>();
    }

    // Only load if there's no content
    if (topicManager != null && 
        (topicManager.GetActiveParent().childCount == 0 && 
         topicManager.GetInactiveParent().childCount == 0))
    {
        await topicManager.LoadStudySets();
    }
    
    if (panelAnimations != null)
    {
        panelAnimations.ShowPanel();
    }
    else
    {
        gameObject.SetActive(true);
    }
}

    public void HidePanel()
    {
        if (panelAnimations != null)
        {
            panelAnimations.HidePanel();
        }
        else
        {
            gameObject.SetActive(false);
        }
    }

    public void SetMode(bool isPicking)
    {
        isPickingMode = isPicking;
        UpdateUI();
        ShowPanel(); // Show the panel when mode is set
    }

    private void HandleTopicConfirmed(string selectedTopic)
    {
        Debug.Log($"<color=#00ff00>Topic Selection Confirmed:</color> {selectedTopic}");
        OnPanelConfirmed?.Invoke();
        HidePanel();
    }

    private void UpdateUI()
    {
        // Update UI based on pick/suggest mode
        string modeText = isPickingMode ? "Pick a Topic" : "Get a Topic Suggestion";
        Debug.Log($"<color=#00ffff>Panel Mode Set:</color> {modeText}");
    }

    private void OnDestroy()
    {
        if (confirmButton != null)
        {
            confirmButton.OnTopicConfirmed -= HandleTopicConfirmed;
        }
    }
}
using UnityEngine;
using UnityEngine.UI;
using TMPro;
using System;
using YVTC.Data;
using YVTC.Managers;
using Firebase.Auth;
using Firebase.Firestore;

namespace YVTC.UI
{
public class TopicButton : MonoBehaviour
{
    [SerializeField] private TMP_Text topicText;
    [SerializeField] private Image selectionImage;
    [SerializeField] private Sprite activeSelectionSprite;
    [SerializeField] private Sprite inactiveSelectionSprite;
    [SerializeField] private Button button;

    private TopicSelectionPath topicData;
    private bool isActive;
    private TopicSelectionManager topicManager;
    private bool isProcessing = false; // Add this to prevent multiple clicks

    private void Start()
    {
        Debug.Log("TopicButton started");
        if (button == null)
        {
            button = GetComponent<Button>();
        }

        if (button != null)
        {
            Debug.Log("Found button component");
            button.onClick.AddListener(() => {
                Debug.Log("Button clicked from Start listener");
                if (!isProcessing) // Only process if not already processing
                {
                    OnButtonClicked();
                }
            });
        }
        else
        {
            Debug.LogError("No button component found!");
        }
    }

    public void Initialize(TopicSelectionPath data, bool active)
    {
        Debug.Log($"Initializing TopicButton with path: {data.subtopicId}");
        topicData = data;
        isActive = active;

        if (topicText != null)
        {
            topicText.text = data.subtopicId;
            Debug.Log($"Set text to: {data.subtopicId}");
        }
        else
        {
            Debug.LogError("Topic text component is not assigned!");
        }

        topicManager = FindFirstObjectByType<TopicSelectionManager>();
        
        if (button == null)
        {
            button = GetComponent<Button>();
        }

        UpdateVisualState();
    }

private async void OnButtonClicked()
{
    if (isProcessing || this == null || !gameObject.activeInHierarchy)
    {
        Debug.Log("Button is already processing or has been destroyed");
        return;
    }

    isProcessing = true;
    button.interactable = false;

    try
    {
        if (topicManager == null)
        {
            Debug.LogError("Topic manager not found");
            return;
        }

        Debug.Log($"=== TOPIC BUTTON CLICKED ===");
        Debug.Log($"TopicID: {topicData.categoryId}");
        Debug.Log($"Current state: {(isActive ? "active" : "inactive")}");
        Debug.Log($"Attempting to move to: {(!isActive ? "active" : "inactive")}");

        Transform targetParent = !isActive ? 
            topicManager.GetActiveParent() : 
            topicManager.GetInactiveParent();

        if (targetParent == null)
        {
            Debug.LogError("Target parent is null");
            return;
        }

        if (!isActive)
        {
            Debug.Log("Calling ActivateStudySet...");
            await topicManager.ActivateStudySet(topicData.categoryId);
            Debug.Log("After ActivateStudySet call");
            
            if (this != null && gameObject != null && gameObject.activeInHierarchy)
            {
                Debug.Log($"Moving to active parent: {targetParent.name}");
                transform.SetParent(targetParent, false);
                isActive = true;
                UpdateVisualState();
            }
        }
        else
        {
            Debug.Log("Calling DeactivateStudySet...");
            await topicManager.DeactivateStudySet(topicData.categoryId);
            Debug.Log("After DeactivateStudySet call");
            
            if (this != null && gameObject != null && gameObject.activeInHierarchy)
            {
                Debug.Log($"Moving to inactive parent: {targetParent.name}");
                transform.SetParent(targetParent, false);
                isActive = false;
                UpdateVisualState();
            }
        }

        Debug.Log($"Button state after toggle: {(isActive ? "active" : "inactive")}");
        Debug.Log("=== END TOPIC BUTTON CLICKED ===");
    }
    catch (Exception e)
    {
        Debug.LogError($"Error toggling topic status: {e.Message}\nStack trace: {e.StackTrace}");
    }
    finally
    {
        if (this != null && gameObject != null && gameObject.activeInHierarchy)
        {
            isProcessing = false;
            if (button != null)
            {
                button.interactable = true;
            }
        }
    }
}

    private void UpdateVisualState()
    {
        if (this == null || !gameObject.activeInHierarchy) return;

        if (selectionImage != null)
        {
            selectionImage.sprite = isActive ? activeSelectionSprite : inactiveSelectionSprite;
            Debug.Log($"Selection Sprite changed to: {(isActive ? "active" : "inactive")}");
        }
        else
        {
            Debug.LogError("Selection Image is not assigned!");
        }
    }

    private void OnDestroy()
    {
        if (button != null)
        {
            button.onClick.RemoveAllListeners();
        }
    }
}
}
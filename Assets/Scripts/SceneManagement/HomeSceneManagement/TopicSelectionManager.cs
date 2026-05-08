using UnityEngine;
using Firebase.Firestore;
using TMPro;
using UnityEngine.UI;
using System.Collections.Generic;
using System.Threading.Tasks;
using System;
using System.Linq;
using Firebase.Auth;
using DG.Tweening;
using YVTC.UI;
using YVTC.Data;
using YVTC.Managers;

public class TopicSelectionManager : MonoBehaviour
{
    public Transform GetActiveParent() => dynamicContentParent;
    public Transform GetInactiveParent() => inactiveDynamicContentParent;
    
    [Header("UI References")]
    [SerializeField] private GameObject topicButtonPrefab;
    [SerializeField] private Transform dynamicContentParent;
    [SerializeField] private Transform inactiveDynamicContentParent; 
    [SerializeField] private TextMeshProUGUI titleText;
    [SerializeField] private CanvasGroup panelCanvasGroup;
    
    [Header("Navigation")]
    [SerializeField] private Button activeButton;
    [SerializeField] private Button inactiveButton;
    [SerializeField] private Sprite blueSprite;
    [SerializeField] private Sprite orangeSprite;
    [SerializeField] private float animationDuration = 0.25f;

    [Header("Button Sprites")]
    [SerializeField] private Sprite activeButtonSprite;
    [SerializeField] private Sprite inactiveButtonSprite;

    [Header("Active List Positions")]
    [SerializeField] private float activeStartX = 0f;
    [SerializeField] private float activeEndX = -100f;

    [Header("Inactive List Positions")] 
    [SerializeField] private float inactiveStartX = 100f;
    [SerializeField] private float inactiveEndX = 0f;

    private FirebaseFirestore db;
    private FirebaseAuth auth;
    private bool showingActiveTopics = true;
    private string userId;
    private List<YVTC.Data.PendingSetChange> pendingChanges = new List<YVTC.Data.PendingSetChange>();
private async void Start()
{
    db = FirebaseFirestore.DefaultInstance;
    auth = FirebaseAuth.DefaultInstance;
    userId = FirebaseAuth.DefaultInstance.CurrentUser?.UserId;
    
    Debug.Log($"TopicSelectionManager Start - User ID: {userId ?? "None"}");
    
    if (panelCanvasGroup != null)
    {
        panelCanvasGroup.alpha = 1;
        panelCanvasGroup.interactable = true;
        panelCanvasGroup.blocksRaycasts = true;
    }

    // No need for SyncManager initialization - we'll sync when needed
    SetupNavigationButtons();
    await LoadStudySets();
}

    private void SetupNavigationButtons()
    {
        if (activeButton != null)
        {
            activeButton.onClick.AddListener(ShowActiveTopics);
            activeButton.image.sprite = blueSprite;
        }

        if (inactiveButton != null)
        {
            inactiveButton.onClick.AddListener(ShowInactiveTopics);
            inactiveButton.image.sprite = orangeSprite;
        }
    }

    private void ShowActiveTopics()
    {
        if (!showingActiveTopics)
        {
            AnimateTransition(true);
            activeButton.image.sprite = blueSprite;
            inactiveButton.image.sprite = orangeSprite;
            titleText.text = "Active Study Sets";
            showingActiveTopics = true;
        }
    }

    private void ShowInactiveTopics()
    {
        if (showingActiveTopics)
        {
            AnimateTransition(false);
            activeButton.image.sprite = orangeSprite;
            inactiveButton.image.sprite = blueSprite;
            titleText.text = "Inactive Study Sets";
            showingActiveTopics = false;
        }
    }

    private void AnimateTransition(bool toActive)
    {
        if (toActive)
        {
            dynamicContentParent.DOLocalMoveX(activeStartX, animationDuration).SetEase(Ease.OutQuad);
            inactiveDynamicContentParent.DOLocalMoveX(inactiveStartX, animationDuration).SetEase(Ease.OutQuad);
        }
        else
        {
            dynamicContentParent.DOLocalMoveX(activeEndX, animationDuration).SetEase(Ease.OutQuad);
            inactiveDynamicContentParent.DOLocalMoveX(inactiveEndX, animationDuration).SetEase(Ease.OutQuad);
        }
    }


public async Task LoadStudySets()
{
    ClearDynamicContent();
    try
    {
        if (string.IsNullOrEmpty(userId))
        {
            Debug.Log("No user logged in - skipping study set load");
            return;
        }

        // Load user data from Firestore first
        var userDoc = await FirebaseFirestore.DefaultInstance
            .Collection("users")
            .Document(userId)
            .GetSnapshotAsync();

        if (userDoc.Exists)
        {
            await LocalStorageManager.Instance.SaveUserDataFromFirestore(userId, userDoc);
        }
            
        var userData = await LocalStorageManager.Instance.LoadUserData(userId);
        Debug.Log($"LoadStudySets - Active sets: {string.Join(", ", userData.activeStudySets)}");
        Debug.Log($"LoadStudySets - Inactive sets: {string.Join(", ", userData.inactiveStudySets)}");
        if (userData == null)
        {
            Debug.Log("No user data found - first time user?");
            return;
        }

        Debug.Log($"Found active sets: {string.Join(", ", userData.activeStudySets)}");
        Debug.Log($"Found inactive sets: {string.Join(", ", userData.inactiveStudySets)}");

        foreach (string setId in userData.activeStudySets)
        {
            await LoadAndCreateButton(setId, true);
        }

        foreach (string setId in userData.inactiveStudySets)
        {
            await LoadAndCreateButton(setId, false);
        }
    }
    catch (Exception e)
    {
        Debug.LogError($"Error loading study sets: {e.Message}");
    }
}


    public async Task RefreshStudySets()
    {
        Debug.Log("Refreshing study sets after login");
        userId = FirebaseAuth.DefaultInstance.CurrentUser?.UserId;
        await LoadStudySets();
    }

private async Task LoadAndCreateButton(string setId, bool isActive)
{
    try
    {
        Debug.Log($"LoadAndCreateButton - SetId: {setId}, isActive: {isActive}"); // New debug line
        Debug.Log($"Loading study set: {setId}");
        
        var studySetData = await LocalStorageManager.Instance.LoadStudySet(setId);
        
        if (studySetData == null || string.IsNullOrEmpty(studySetData.title))
        {
            Debug.Log($"Study set {setId} not found in local storage or has no title, loading from Firestore");
            var setDoc = await db.Collection("study_sets")
                .Document(setId)
                .GetSnapshotAsync();

            if (setDoc.Exists)
            {
                var title = setDoc.GetValue<string>("title");
                if (string.IsNullOrEmpty(title))
                {
                    Debug.LogError($"Study set {setId} exists in Firestore but has no title");
                    return;
                }

                Debug.Log($"Loaded from Firestore - Title: {title}");
                
                studySetData = new StudySetData
                {
                    setId = setId,
                    title = title,
                    questions = studySetData?.questions ?? new List<QuestionDataStorage>(),
                    lastUpdated = setDoc.GetValue<Timestamp>("updatedAt").ToDateTime().Ticks
                };
                
                await LocalStorageManager.Instance.SaveStudySet(setId, studySetData);
            }
            else
            {
                Debug.LogError($"Study set {setId} not found in Firestore");
                return;
            }
        }

        Debug.Log($"Creating button for study set {setId} with title: {studySetData.title}");
        CreateButton(setId, studySetData.title, isActive);
    }
    catch (Exception e)
    {
        Debug.LogError($"Error loading study set {setId}: {e.Message}\nStack trace: {e.StackTrace}");
    }
}

public async Task ActivateStudySet(string setId) 
{
    try {
        string userId = auth.CurrentUser?.UserId;
        Debug.Log($"=== ACTIVATING STUDY SET ===");
        Debug.Log($"ActivateStudySet - User ID: {userId}, Set ID: {setId}");
        Debug.Log($"Current pending changes before activation: {pendingChanges.Count}");
        
        if (string.IsNullOrEmpty(userId)) {
            Debug.LogError("No user ID found");
            return;
        }

        // Update local storage first
        Debug.Log("Updating local storage for activation...");
        await LocalStorageManager.Instance.UpdateUserStudySets(userId, setId, true);
        
        // Add to pending changes
        Debug.Log("Adding activation to pending changes...");
        pendingChanges.Add(new PendingSetChange { 
            SetId = setId, 
            IsActivating = true 
        });
        
        Debug.Log($"Current pending changes after activation: {pendingChanges.Count}");
        Debug.Log("=== END ACTIVATING STUDY SET ===");
    }
    catch (Exception e) {
        Debug.LogError($"Error queuing study set activation: {e.Message}\nStack trace: {e.StackTrace}");
    }
}

public async Task DeactivateStudySet(string setId)
{
    try {
        string userId = auth.CurrentUser?.UserId;
        Debug.Log($"DeactivateStudySet - User ID: {userId}, Set ID: {setId}");
        
        if (string.IsNullOrEmpty(userId)) {
            Debug.LogError("No user ID found");
            return;
        }

        // Update local storage first
        Debug.Log("Updating local storage...");
        await LocalStorageManager.Instance.UpdateUserStudySets(userId, setId, false);
        
        // Add to pending changes
        Debug.Log("Adding to pending changes...");
        pendingChanges.Add(new PendingSetChange { 
            SetId = setId, 
            IsActivating = false 
        });
        
        Debug.Log($"Current pending changes count: {pendingChanges.Count}");
        
        // Do NOT call LoadStudySets here - let the TopicButton handle the UI update
    }
    catch (Exception e) {
        Debug.LogError($"Error queuing study set deactivation: {e.Message}\nStack trace: {e.StackTrace}");
        throw;
    }
}

    // Call this when the confirm button is clicked
public async Task ConfirmSetChanges()
{
    if (pendingChanges.Count == 0) return;

    try {
        // Use LocalStorageManager to sync pending changes with Firestore
        await LocalStorageManager.Instance.UpdateFirestoreWithPendingChanges(userId, pendingChanges);
        
        // Clear pending changes after successful sync
        pendingChanges.Clear();
        
        // Reload UI to ensure everything is in sync
        await LoadStudySets();
    }
    catch (Exception e) {
        Debug.LogError($"Error confirming study set changes: {e.Message}");
    }
}

public async Task OptimizeStudySets()
{
    Debug.Log("Starting study set optimization...");
    var userData = await LocalStorageManager.Instance.LoadUserData(userId);
    var spacedManager = SpacedRepetitionManager.Instance;
    
    Debug.Log($"Found {userData.activeStudySets.Count} active study sets to optimize");
    
    foreach (var studySetId in userData.activeStudySets)
    {
        Debug.Log($"\nOptimizing study set: {studySetId}");
        var studySet = await LocalStorageManager.Instance.LoadStudySet(studySetId, false);
        Debug.Log($"Study set '{studySet.title}' has {studySet.questions.Count} questions");

        var originalOrder = studySet.questions.Select(q => q.id).ToList();
        
        // Using new optimized queue method that loads metrics directly
        var optimizedQuestions = await spacedManager.OptimizeQuestionQueue(
            studySet.questions,
            userId,
            studySetId
        );
        
        var newOrder = optimizedQuestions.Select(q => q.id).ToList();

        // Log states before saving
        await LogQuestionStates(studySet.questions, studySetId);
        
        await LocalStorageManager.Instance.SaveOptimizedOrder(studySetId, newOrder);

        await LogOptimizationResults(originalOrder, newOrder, studySetId);
    }
    
    Debug.Log("\nStudy set optimization completed!");
}
public void TriggerOptimization()
{
    // This wrapper method for the inspector
    _ = OptimizeStudySets();  
}

private async Task LogQuestionStates(List<QuestionDataStorage> questions, string studySetId)
{
    Debug.Log("\nPre-optimization question states:");
    foreach (var question in questions)
    {
        var metrics = await LocalStorageManager.Instance.GetQuestionMetrics(userId, studySetId, question.id);
        if (metrics != null)
        {
            Debug.Log($"Question {question.id}:");
            Debug.Log($"  - Next review date: {metrics.nextReviewDate}");
            Debug.Log($"  - Mastery level: {metrics.mastery}");
            Debug.Log($"  - Number of attempts: {metrics.attempts.Count}");
            if (metrics.attempts.Any())
            {
                var lastAttempt = metrics.attempts.Last();
                Debug.Log($"  - Last attempt: Rating={lastAttempt.rating}, Correct={lastAttempt.wasCorrect}");
            }
        }
        else
        {
            Debug.Log($"Question {question.id}: No previous metrics (new question)");
        }
    }
}

private async Task LogOptimizationResults(List<string> originalOrder, List<string> newOrder, string studySetId)
{
    Debug.Log("\nOptimization Results:");
    Debug.Log("Question order changes:");
    for (int i = 0; i < newOrder.Count; i++)
    {
        var questionId = newOrder[i];
        var oldPosition = originalOrder.IndexOf(questionId);
        var movement = oldPosition - i;
        string movementDesc = movement == 0 ? "unchanged" :
                            movement > 0 ? $"moved up {movement} positions" :
                            $"moved down {Math.Abs(movement)} positions";
        
        Debug.Log($"Question {questionId}: {movementDesc}");
        
        var metrics = await LocalStorageManager.Instance.GetQuestionMetrics(userId, studySetId, questionId);
        if (metrics != null)
        {
            Debug.Log($"  Reason: Review Date={metrics.nextReviewDate}, " +
                     $"Mastery={metrics.mastery}, " +
                     $"Recent Performance={GetRecentPerformance(metrics)}");
        }
        else
        {
            Debug.Log("  Reason: New question (no previous metrics)");
        }
    }
}

private string GetRecentPerformance(QuestionMetrics metrics)
{
    if (!metrics.attempts.Any()) return "No attempts";
    
    var recentAttempts = metrics.attempts.TakeLast(5).ToList();
    int correctCount = recentAttempts.Count(a => a.wasCorrect);
    float avgRating = (float)recentAttempts.Average(a => a.rating);
    return $"{correctCount}/{recentAttempts.Count} correct, avg rating: {avgRating:F1}";
}

    private void HandleStudySetSelection(string setId, string title)
    {
        Debug.Log($"Selected study set: {title} ({setId})");
    }

private void CreateButton(string id, string text, bool isActive)
{
    Transform parent = isActive ? dynamicContentParent : inactiveDynamicContentParent;
    Debug.Log($"CreateButton - ID: {id}, Text: {text}, IsActive: {isActive}, Parent: {parent.name}"); // New debug line
    
    GameObject buttonObj = Instantiate(topicButtonPrefab, parent);
    TopicButton topicButton = buttonObj.GetComponent<TopicButton>();
    
    Debug.Log($"Creating button with id: {id} and text: {text}");

    var topicPath = new TopicSelectionPath
    {
        categoryId = id,
        subtopicId = text
    };

    if (string.IsNullOrEmpty(text))
    {
        Debug.LogError($"Empty text for study set {id}");
    }

    Button button = buttonObj.GetComponent<Button>();
    if (button != null)
    {
        button.onClick.AddListener(() => {
            PlayerPrefs.SetString("SelectedTopic", id);
            PlayerPrefs.Save();
            LocalStorageManager.Instance.SaveTopicSelection(topicPath);
            Debug.Log($"Saved selected topic to PlayerPrefs and LocalStorage: {id}");
            
            HandleStudySetSelection(id, text);
        });
    }

    topicButton.Initialize(topicPath, isActive);
}

    private void ClearDynamicContent()
    {
        ClearParent(dynamicContentParent);
        ClearParent(inactiveDynamicContentParent);
    }

    private void ClearParent(Transform parent)
    {
        if (parent == null) return;
        foreach (Transform child in parent)
        {
            Destroy(child.gameObject);
        }
    }

    private void OnDestroy()
    {
        if (activeButton != null) activeButton.onClick.RemoveListener(ShowActiveTopics);
        if (inactiveButton != null) inactiveButton.onClick.RemoveListener(ShowInactiveTopics);
        DOTween.Kill(dynamicContentParent);
        DOTween.Kill(inactiveDynamicContentParent);
    }

    // Helper method to check if there are pending changes
public bool HasPendingChanges()
{
    return pendingChanges.Count > 0;
}

public List<PendingSetChange> GetPendingChanges()
{
    return pendingChanges;
}

public void ClearPendingChanges()
{
    pendingChanges.Clear();
}
}
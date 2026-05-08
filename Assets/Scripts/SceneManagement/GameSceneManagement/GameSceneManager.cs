using UnityEngine;
using UnityEngine.UI;
using TMPro;
using System.Collections.Generic;
using System.Linq;
using YVTC.Data; 
using YVTC.Managers;
using System;
using System.Threading.Tasks;
using Firebase.Auth;
using Newtonsoft.Json;
using Firebase.Firestore;
using UnityEngine.SceneManagement;

namespace YVTC.SceneManagement
{
    public class GameSceneManager : MonoBehaviour
    {
        [Header("Analytics")]
        [SerializeField] private AnalyticsManager analyticsManager;
        [Header("Scoring")]
        [SerializeField] private ScoringManager scoringManager;

        [Header("UI References - 4x1 Multiple Choice")]
        [SerializeField] private TMP_Text questionText;
        [SerializeField] private TMP_Text[] answerTexts;
        [SerializeField] private Button[] answerButtons;
        [SerializeField] private Image[] answerButtonImages;

        [Header("UI References - Explanation")]
        [SerializeField] private TMP_Text explanationText;

        [Header("UI References - Title")]
        [SerializeField] private TMP_Text questionTitleText;

        [Header("UI References - Level")]
        [SerializeField] private TMP_Text levelNumberText;

        [Header("Button Sprites")]
        [SerializeField] private Sprite defaultButtonSprite;
        [SerializeField] private Sprite correctAnswerSprite;
        [SerializeField] private Sprite incorrectAnswerSprite;

        [Header("Rating System")]
        [SerializeField] private GameObject ratingSystemPrefab;
        [SerializeField] private ProgressBarIconManager progressBarManager;
        [SerializeField] private Button returnToLevelSelectionButton;

        [Header("Debug Settings")]
        [SerializeField] private bool debugMode = false;

        [Header("Feedback")]
        [SerializeField] private TextFeedback textFeedback;

        private bool isAwaitingRating = false;
        private bool isCurrentAnswerCorrect = false;

        // Question management
        private Queue<QuestionDataStorage> questionQueue;
        private QuestionDataStorage currentQuestion;
        private List<QuestionDataStorage> allQuestions;
        private List<int> recentRatings = new List<int>();
        private Dictionary<string, List<QuestionRating>> questionRatings = new Dictionary<string, List<QuestionRating>>();
        private float sessionStartTime;
        private string userId;
        private string currentStudySetId;
        private float startAnswerTime;

        private Dictionary<string, QuestionMetrics> localMetricsCache = new Dictionary<string, QuestionMetrics>();
        private List<PendingRatingChange> pendingRatings = new List<PendingRatingChange>();

private async void Start()
{

    userId = FirebaseAuth.DefaultInstance.CurrentUser?.UserId;
    startAnswerTime = Time.time;
    sessionStartTime = Time.time;
        analyticsManager = FindObjectOfType<AnalyticsManager>();

        if (analyticsManager == null)
        {
            Debug.LogError("AnalyticsManager not found in the scene! Make sure it's attached to a GameObject.");
        }
    InitializeQuestionQueue();
    LoadStoredRatings();

    if (returnToLevelSelectionButton != null)
    {
        returnToLevelSelectionButton.onClick.AddListener(OnReturnToLevelSelectionClicked);
    }

    // Set currentStudySetId from loaded questions
    if (allQuestions != null && allQuestions.Count > 0)
    {
        currentStudySetId = allQuestions[0].path.Split('/')[1];  // Gets "8FTahkSzjQvOI5YoIYP9" from "study_sets/8FTahkSzjQvOI5YoIYP9"
        Debug.Log($"Set current study set ID: {currentStudySetId}");
    }

    // Initialize scoring system
    if (scoringManager != null)
    {
        scoringManager.Initialize(allQuestions.Select(q => q.id).ToList());
    }

    // Level number
        if (levelNumberText != null)
    {
        int currentLevel = PlayerPrefs.GetInt("CurrentLevelNumber", 1);  // Default to 1 if not found
        levelNumberText.text = $"{currentLevel}";
    }
}

private async void LoadStoredRatings()
{
    foreach (var question in allQuestions)
    {
        try
        {
            var metrics = await GetQuestionMetrics(question.id);
            if (metrics.attempts != null && metrics.attempts.Count > 0)
            {
                questionRatings[question.id] = metrics.attempts.Select(a => 
                    new QuestionRating(a.rating, a.wasCorrect, a.timestamp)
                ).ToList();
                Debug.Log($"Loaded {metrics.attempts.Count} ratings for question {question.id}");
            }
            else
            {
                questionRatings[question.id] = new List<QuestionRating>();
                Debug.Log($"No ratings found for question {question.id}, initializing empty list");
            }
        }
        catch (Exception e)
        {
            Debug.LogError($"Error loading ratings for question {question.id}: {e.Message}");
            questionRatings[question.id] = new List<QuestionRating>();
        }
    }
}

        private void InitializeQuestionQueue()
        {
            allQuestions = LocalStorageManager.Instance.GetActiveLevelQuestions();

            if (debugMode)
            {
                Debug.Log($"Loaded {allQuestions.Count} questions for this level");
                LogQuestions(allQuestions);
            }

            if (allQuestions.Count == 0)
            {
                Debug.LogError("No questions loaded for this level!");
                return;
            }

            ShuffleAndRefillQueue();
            DisplayCurrentQuestion();
        }
private async Task ProcessAnswerAndRating(bool wasCorrect, Button selectedAnswerButton)
{
    float responseTime = Time.time - startAnswerTime;
    // Add await here
    var metrics = await GetQuestionMetrics(currentQuestion.id);
    metrics.attempts.Add(new AttemptData
    {
        timestamp = DateTime.Now,
        rating = 0,  // Will be set when rating is provided
        wasCorrect = wasCorrect,
        responseTime = responseTime
    });

    await LocalStorageManager.Instance.UpdateQuestionMetrics(
        userId, 
        currentStudySetId,
        metrics
    );

    ShowRatingUI(selectedAnswerButton);
}
private async Task<QuestionMetrics> GetQuestionMetrics(string questionId)
{
    try 
    {
        // Use new direct method instead of going through UserData
        return await LocalStorageManager.Instance.GetQuestionMetrics(
            userId,
            currentStudySetId,
            questionId
        );
    }
    catch (Exception e)
    {
        Debug.LogError($"Error getting metrics for question {questionId}: {e.Message}");
        return SpacedRepetitionManager.Instance.InitializeQuestionMetrics(questionId);
    }
}
private void ShuffleAndRefillQueue()
{
    if (questionQueue == null)
    {
        questionQueue = new Queue<QuestionDataStorage>();
    }

    Debug.Log($"=== Refilling Queue ===");
    Debug.Log($"Total questions available: {allQuestions.Count}");

    questionQueue.Clear();
    var prioritizedQuestions = allQuestions.OrderBy(q =>
    {
        if (!questionRatings.ContainsKey(q.id) || questionRatings[q.id].Count == 0)
            return int.MaxValue;
        return questionRatings[q.id].Last().rating;
    }).ToList();

    ShuffleList(prioritizedQuestions);

    foreach (var question in prioritizedQuestions)
    {
        questionQueue.Enqueue(question);
    }

    Debug.Log($"Queue refilled with {questionQueue.Count} questions");
}

        private void ShuffleList<T>(List<T> list)
        {
            int n = list.Count;
            while (n > 1)
            {
                n--;
                int k = UnityEngine.Random.Range(0, n + 1);
                T value = list[k];
                list[k] = list[n];
                list[n] = value;
            }
        }

        private void DisplayCurrentQuestion()
        {
            if (questionQueue.Count == 0)
            {
                ShuffleAndRefillQueue();
            }

            currentQuestion = questionQueue.Dequeue();

            if (currentQuestion == null)
            {
                Debug.LogError("Failed to get next question from queue!");
                return;
            }
            if (questionTitleText != null && currentQuestion.tags != null && currentQuestion.tags.Any())
            {
                // Convert first letter of each tag to uppercase
                var formattedTags = currentQuestion.tags.Select(tag => 
                    tag.Length > 0 ? char.ToUpper(tag[0]) + tag.Substring(1) : tag);
                    
                string tagDisplay = string.Join(", ", formattedTags) + "...";
                
                var typewriter = questionTitleText.GetComponent<TypewriterEffect>();
                if (typewriter != null)
                {
                    typewriter.TypeText(tagDisplay);
                }
                else
                {
                    questionTitleText.text = tagDisplay;
                }
            }

            ResetButtonSprites();

            if (questionText != null)
            {
                var typewriter = questionText.GetComponent<TypewriterEffect>();
                if (typewriter != null)
                {
                    typewriter.TypeText(currentQuestion.questionText);
                }
                else
                {
                    questionText.text = currentQuestion.questionText;
                }
            }

                if (explanationText != null)
    {
        var typewriter = explanationText.GetComponent<TypewriterEffect>();
        if (typewriter != null)
        {
            typewriter.TypeText(currentQuestion.explanation);
        }
        else
        {
            explanationText.text = currentQuestion.explanation;
        }
    }

            if (answerTexts == null || answerTexts.Length < 4 || answerButtons == null || answerButtons.Length < 4)
            {
                Debug.LogError("Not all answer UI components are assigned!");
                return;
            }

            ClearAnswerButtonListeners();
            SetupAnswerButtons();

            if (debugMode)
            {
                Debug.Log($"Displaying question: {currentQuestion.questionText}");
                Debug.Log($"Questions remaining in queue: {questionQueue.Count}");
            }
        }

        private void ResetButtonSprites()
        {
            if (answerButtonImages == null || defaultButtonSprite == null) return;

            for (int i = 0; i < answerButtonImages.Length; i++)
            {
                if (answerButtonImages[i] != null)
                {
                    answerButtonImages[i].sprite = defaultButtonSprite;
                }
                if (answerTexts[i] != null)
                {
                    answerTexts[i].gameObject.SetActive(true);
                }
                if (answerButtons[i] != null)
                {
                    answerButtons[i].interactable = true;
                }
            }

            isAwaitingRating = false;
        }

        private void ClearAnswerButtonListeners()
        {
            if (answerButtons == null) return;

            for (int i = 0; i < answerButtons.Length; i++)
            {
                if (answerButtons[i] != null)
                {
                    answerButtons[i].onClick.RemoveAllListeners();
                }
            }
        }

        private void SetupAnswerButtons()
        {
            List<string> answers = new List<string>(currentQuestion.options);
            if (answers.Count < 4)
            {
                Debug.LogError($"Question {currentQuestion.id} doesn't have enough options!");
                return;
            }

            ShuffleList(answers);

            for (int i = 0; i < 4; i++)
            {
                string answerText = answers[i];
                answerTexts[i].text = answerText;
                int index = i;
                answerButtons[i].onClick.AddListener(() => OnAnswerSelected(answerText));
            }
        }

private void OnAnswerSelected(string selectedAnswer)
{
    if (isAwaitingRating) return;

    isCurrentAnswerCorrect = selectedAnswer == currentQuestion.correctAnswer;
    Debug.Log($"Answer selected: {selectedAnswer}");
    Debug.Log($"Current question ID: {currentQuestion.id}");
    Debug.Log($"Answer was correct: {isCurrentAnswerCorrect}");

    // Calculate response time as soon as answer is selected
    float responseTime = Time.time - startAnswerTime;

    // Process scoring immediately after answer is determined
    if (scoringManager != null)
    {
        scoringManager.ProcessAnswer(
            isCurrentAnswerCorrect,
            currentQuestion.id,
            questionRatings.ContainsKey(currentQuestion.id) ? questionRatings[currentQuestion.id] : null,
            responseTime
        );
    }
    // Text image feedback trigger
        if (textFeedback != null)
    {
        if (isCurrentAnswerCorrect)
        {
            textFeedback.ShowCorrectFeedback();
        }
        else
        {
            textFeedback.ShowIncorrectFeedback();
        }
    }

    // Update UI and visual feedback
    if (answerButtonImages != null && correctAnswerSprite != null && incorrectAnswerSprite != null)
    {
        for (int i = 0; i < answerButtons.Length; i++)
        {
            if (answerTexts[i].text == selectedAnswer)
            {
                Debug.Log($"Showing rating UI for answer button {i}");
                answerButtonImages[i].sprite = isCurrentAnswerCorrect ? correctAnswerSprite : incorrectAnswerSprite;
                ShowRatingUI(answerButtons[i]);
            }
            else if (!isCurrentAnswerCorrect && answerTexts[i].text == currentQuestion.correctAnswer)
            {
                answerButtonImages[i].sprite = correctAnswerSprite;
            }
        }
    }

    UpdateQuestionAnalytics(isCurrentAnswerCorrect);
    isAwaitingRating = true;
    
    // Reset the start time for the next question
    startAnswerTime = Time.time;
}

private void ShowRatingUI(Button selectedAnswerButton)
{
    // Hide the answer text
    var answerText = selectedAnswerButton.GetComponentInChildren<TMP_Text>();
    if (answerText != null)
    {
        answerText.gameObject.SetActive(false);
    }

    // Create rating UI
    var ratingObject = Instantiate(ratingSystemPrefab, selectedAnswerButton.transform);
    var ratingSystem = ratingObject.GetComponent<RatingSystem>();

    // Position the rating UI
    RectTransform rectTransform = ratingObject.GetComponent<RectTransform>();
    if (rectTransform != null)
    {
        rectTransform.anchoredPosition = Vector2.zero;
        rectTransform.localScale = Vector3.one;
    }

    // Set up rating callback
    ratingSystem.OnRatingSelected += async (rating) =>
    {
        OnRatingSelected(rating);  // Call the main rating handler
        Destroy(ratingObject);
    };

    // Disable other answer buttons
    foreach (var button in answerButtons)
    {
        if (button != null)
        {
            button.interactable = false;
        }
    }
}


        private void UpdateQuestionAnalytics(bool isCorrect)
        {
            if (!currentQuestion.analytics.ContainsKey("performanceMetrics"))
            {
                currentQuestion.analytics["performanceMetrics"] = new Dictionary<string, object>();
            }

            var metrics = currentQuestion.analytics["performanceMetrics"] as Dictionary<string, object>;
            if (metrics != null)
            {
                if (!metrics.ContainsKey("correctAttempts")) metrics["correctAttempts"] = 0;
                if (!metrics.ContainsKey("incorrectAttempts")) metrics["incorrectAttempts"] = 0;

                if (isCorrect)
                    metrics["correctAttempts"] = ((int)metrics["correctAttempts"]) + 1;
                else
                    metrics["incorrectAttempts"] = ((int)metrics["incorrectAttempts"]) + 1;
            }
        }

private async void OnRatingSelected(int rating)
{
    try 
    {
        Debug.Log($"\n--- Rating Selected ---");
        Debug.Log($"Rating selected: {rating} out of 5");
        
        // Get current metrics
        var metrics = await GetQuestionMetrics(currentQuestion.id);
        
        // Add new attempt
        metrics.attempts.Add(new AttemptData
        {
            timestamp = DateTime.Now,
            rating = rating,
            wasCorrect = isCurrentAnswerCorrect,
            responseTime = Time.time - startAnswerTime
        });

        // Calculate next review interval
        float nextInterval = SpacedRepetitionManager.Instance.CalculateNextInterval(metrics, rating, isCurrentAnswerCorrect);
        metrics.nextReviewDate = DateTime.Now.AddDays(nextInterval);

        // Save updates
        await LocalStorageManager.Instance.UpdateQuestionMetrics(
            userId, 
            currentStudySetId,
            metrics
        );

        // Update UI with new rating
        UpdateUIAfterRating(rating);
        isAwaitingRating = false;
        // Update analytics
        await AnalyticsManager.Instance.RecordQuestionAttempt(
            currentQuestion,
            isCurrentAnswerCorrect,
            Time.time - startAnswerTime,
            rating
        );

// Update streak
AnalyticsManager.Instance.UpdateStreak();

        // Small delay before next question
        await Task.Delay(500);
        
        Debug.Log("Moving to next question...");
        DisplayCurrentQuestion();
    }
    catch (Exception e)
    {
        Debug.LogError($"Error in OnRatingSelected: {e.Message}\nStack trace: {e.StackTrace}");
        isAwaitingRating = false;
    }
}


private void UpdateUIAfterRating(int rating)
{
    Debug.Log($"UpdateUIAfterRating called with rating: {rating}");
    
    // Add new rating to recent ratings
    if (recentRatings == null) recentRatings = new List<int>();
    recentRatings.Add(rating);
    
    // Keep only the last 5 ratings
    if (recentRatings.Count > 5)
    {
        recentRatings.RemoveAt(0);
    }

    Debug.Log($"Recent ratings after update: [{string.Join(", ", recentRatings)}]");

    // Update progress bar if available
    if (progressBarManager != null)
    {
        Debug.Log($"Updating progress bar with {recentRatings.Count} ratings");
        progressBarManager.UpdateProgressBar(recentRatings.ToArray());
    }
    else
    {
        Debug.LogError("progressBarManager is null! Make sure it's assigned in the Unity Inspector.");
    }
}

private async void OnReturnToLevelSelectionClicked()
{
    returnToLevelSelectionButton.interactable = false;

    if (debugMode)
    {
        Debug.Log($"Return clicked. Syncing {pendingRatings.Count} pending ratings and {localMetricsCache.Count} metrics...");
    }

    try
    {
        var db = FirebaseFirestore.DefaultInstance;
        var batch = db.StartBatch();
        int batchCount = 0;

        // Group all changes by question
        var questionUpdates = pendingRatings
            .GroupBy(pr => pr.QuestionId)
            .ToDictionary(g => g.Key, g => g.ToList());

        foreach (var kvp in questionUpdates)
        {
            string questionId = kvp.Key;
            var newRatings = kvp.Value;

            // First get the current data from Firestore
            var questionRef = db.Collection("users")
                .Document(userId)
                .Collection("progress")
                .Document(currentStudySetId)
                .Collection("questions")
                .Document(questionId);

            var docSnapshot = await questionRef.GetSnapshotAsync();
            List<Dictionary<string, object>> existingAttempts = new List<Dictionary<string, object>>();

            if (docSnapshot.Exists)
            {
                var existingAttemptsData = docSnapshot.GetValue<List<Dictionary<string, object>>>("attempts");
                if (existingAttemptsData != null)
                {
                    existingAttempts = existingAttemptsData;
                }
            }

            // Create new attempts to add
            var newAttemptsData = newRatings.Select(pr => new Dictionary<string, object>
            {
                { "rating", pr.Rating },
                { "wasCorrect", pr.WasCorrect },
                { "timestamp", pr.Timestamp },
                { "responseTime", pr.ResponseTime }
            }).ToList();

            // Combine existing and new attempts
            existingAttempts.AddRange(newAttemptsData);

            // Get current metrics if they exist
            var metrics = localMetricsCache.ContainsKey(questionId) 
                ? localMetricsCache[questionId]
                : null;

            var updateData = new Dictionary<string, object>
            {
                { "attempts", existingAttempts }
            };

            if (metrics != null)
            {
                updateData["metrics"] = new Dictionary<string, object>
                {
                    { "easeFactor", metrics.easeFactor },
                    { "interval", metrics.interval },
                    { "nextReviewDate", metrics.nextReviewDate.ToString("o") },
                    { "mastery", metrics.mastery }
                };
            }

            batch.Set(questionRef, updateData, SetOptions.MergeAll);
            batchCount++;

            if (batchCount >= 500)
            {
                await batch.CommitAsync();
                batch = db.StartBatch();
                batchCount = 0;
            }
        }

        if (batchCount > 0)
        {
            await batch.CommitAsync();
        }

        pendingRatings.Clear();
        localMetricsCache.Clear();
        Debug.Log("All analytics successfully synced to Firestore.");
    }
    catch (Exception e)
    {
        Debug.LogError($"Error syncing analytics to Firestore: {e.Message}\nStack trace: {e.StackTrace}");
    }
    finally
    {
        SceneManager.LoadScene("LevelScene");
    }
}

        private void SaveQuestionState()
        {
            LocalStorageManager.Instance.SaveQuestion(currentQuestion, currentQuestion.path);

            var updatedQuestions = allQuestions.Select(q =>
                q.id == currentQuestion.id ? currentQuestion : q
            ).ToList();
            LocalStorageManager.Instance.SaveActiveLevelQuestions(updatedQuestions);
        }

        private void LogQuestions(List<QuestionDataStorage> questions)
        {
            foreach (var question in questions)
            {
                Debug.Log($"\nQuestion ID: {question.id}");
                Debug.Log($"Question Text: {question.questionText}");
                Debug.Log($"Correct Answer: {question.correctAnswer}");
                Debug.Log($"UI Display Mode: {question.uiDisplayMode}");
                Debug.Log("Options:");
                foreach (var option in question.options)
                {
                    Debug.Log($"- {option}");
                }
            }
        }

private void OnDestroy()
{
    ClearAnswerButtonListeners();
    CancelInvoke();

    // Record study session behavior before scene change
    if (AnalyticsManager.Instance != null && currentQuestion != null)
    {
        AnalyticsManager.Instance.UpdateStudyBehavior(
            currentStudySetId,
            Time.time - sessionStartTime  // Now this calculation works
        );
    }
}
    }
}

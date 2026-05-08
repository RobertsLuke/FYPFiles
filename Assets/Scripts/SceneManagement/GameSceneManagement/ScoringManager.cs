using UnityEngine;
using TMPro;
using System;
using System.Collections.Generic;
using System.Linq;
using Newtonsoft.Json;
using YVTC.Data;

[Serializable]
public class QuestionSetScore
{
    public string setId;  // Hash of the question IDs in the set
    public int highScore;
    public DateTime achievedOn;
}

public class ScoringManager : MonoBehaviour
{
    [Header("UI References")]
    [SerializeField] private TMP_Text currentScoreText;
    [SerializeField] private TMP_Text highScoreText;

    [Header("Scoring Parameters")]
    [SerializeField] private int baseCorrectPoints = 100;
    [SerializeField] private int baseIncorrectPenalty = -50;
    [SerializeField] private float maxDifficultyMultiplier = 2.0f;
    [SerializeField] private float streakBonusMultiplier = 0.1f;
    [SerializeField] private int maxStreak = 5;

    private int currentScore = 0;
    private int currentStreak = 0;
    private Dictionary<string, List<QuestionSetScore>> questionSetScores;
    private string currentSetId;
    private bool isInitialized = false;

    private void Awake()
    {
        // Initialize the dictionary in Awake to ensure it's never null
        questionSetScores = new Dictionary<string, List<QuestionSetScore>>();
        LoadScores();
    }

    public void Initialize(List<string> questionIds)
    {
        if (questionIds == null || questionIds.Count == 0)
        {
            Debug.LogError("Cannot initialize ScoringManager with null or empty question IDs");
            return;
        }

        // Create a unique identifier for this set of questions
        currentSetId = GenerateSetId(questionIds);
        ResetScore();
        UpdateScoreDisplay();
        isInitialized = true;

        Debug.Log($"ScoringManager initialized with set ID: {currentSetId}");
    }

    private string GenerateSetId(List<string> questionIds)
    {
        if (questionIds == null || questionIds.Count == 0)
            return null;

        // Sort IDs to ensure same set always generates same hash
        var sortedIds = questionIds.OrderBy(id => id).ToList();
        string concatenatedIds = string.Join(",", sortedIds);
        // Create a hash of the sorted IDs
        return concatenatedIds.GetHashCode().ToString();
    }

    private void LoadScores()
    {
        try
        {
            string scoresJson = PlayerPrefs.GetString("QuestionSetScores", "{}");
            var loadedScores = JsonConvert.DeserializeObject<Dictionary<string, List<QuestionSetScore>>>(scoresJson);
            if (loadedScores != null)
            {
                questionSetScores = loadedScores;
                Debug.Log("Scores loaded successfully");
            }
            else
            {
                Debug.LogWarning("Failed to load scores, creating new dictionary");
                questionSetScores = new Dictionary<string, List<QuestionSetScore>>();
            }
        }
        catch (Exception e)
        {
            Debug.LogError($"Error loading scores: {e.Message}");
            questionSetScores = new Dictionary<string, List<QuestionSetScore>>();
        }
    }

    private void SaveScores()
    {
        try
        {
            string scoresJson = JsonConvert.SerializeObject(questionSetScores);
            PlayerPrefs.SetString("QuestionSetScores", scoresJson);
            PlayerPrefs.Save();
            Debug.Log("Scores saved successfully");
        }
        catch (Exception e)
        {
            Debug.LogError($"Error saving scores: {e.Message}");
        }
    }

    public float CalculateDifficultyMultiplier(string questionId, List<QuestionRating> ratings)
    {
        if (ratings == null || ratings.Count == 0)
            return 1.0f;

        // Use the last 5 ratings (or less if fewer exist)
        var recentRatings = ratings.Skip(Math.Max(0, ratings.Count - 5)).ToList();
        
        // Average rating (1-5 scale)
        float avgRating = (float)recentRatings.Average(r => r.rating);
        
        // Convert to difficulty multiplier (5=easiest gets 1.0x, 1=hardest gets maxDifficultyMultiplier)
        float difficultyMultiplier = 1 + (maxDifficultyMultiplier - 1) * ((5 - avgRating) / 4);
        
        return difficultyMultiplier;
    }

    public void ProcessAnswer(bool isCorrect, string questionId, List<QuestionRating> ratings, float responseTime)
    {
        if (!isInitialized)
        {
            Debug.LogError("ScoringManager not initialized! Please call Initialize() before processing answers.");
            return;
        }

        if (string.IsNullOrEmpty(questionId))
        {
            Debug.LogError("Cannot process answer: questionId is null or empty");
            return;
        }

        float difficultyMultiplier = CalculateDifficultyMultiplier(questionId, ratings);
        float streakBonus = 1 + (Math.Min(currentStreak, maxStreak) * streakBonusMultiplier);
        
        int points;
        if (isCorrect)
        {
            currentStreak++;
            // Faster responses (under 5 seconds) get bonus points
            float timeBonus = Mathf.Max(0, 1 - (responseTime / 5.0f)) * 0.5f;
            points = Mathf.RoundToInt(baseCorrectPoints * difficultyMultiplier * streakBonus * (1 + timeBonus));
        }
        else
        {
            currentStreak = 0;
            points = Mathf.RoundToInt(baseIncorrectPenalty * difficultyMultiplier);
        }

        currentScore += points;
        Debug.Log($"Points awarded: {points} (Current score: {currentScore})");
        
        UpdateScoreDisplay();
        CheckHighScore();
    }

    private void CheckHighScore()
    {
        if (string.IsNullOrEmpty(currentSetId))
        {
            Debug.LogError("Cannot check high score: currentSetId is null or empty");
            return;
        }

        if (!questionSetScores.ContainsKey(currentSetId))
        {
            questionSetScores[currentSetId] = new List<QuestionSetScore>();
        }

        var currentSetScores = questionSetScores[currentSetId];
        int currentHighScore = currentSetScores.Count > 0 ? currentSetScores.Max(s => s.highScore) : 0;

        Debug.Log($"Checking high score - Current: {currentScore}, Previous high: {currentHighScore}");

        if (currentScore > currentHighScore)
        {
            currentSetScores.Add(new QuestionSetScore
            {
                setId = currentSetId,
                highScore = currentScore,
                achievedOn = DateTime.Now
            });

            // Keep only top 5 scores for this set
            questionSetScores[currentSetId] = currentSetScores
                .OrderByDescending(s => s.highScore)
                .Take(5)
                .ToList();

            SaveScores();
            Debug.Log($"New high score achieved: {currentScore}!");
        }
    }

    private void UpdateScoreDisplay()
    {
        if (string.IsNullOrEmpty(currentSetId))
        {
            Debug.LogWarning("Trying to update score display but currentSetId is null");
            return;
        }

        if (currentScoreText != null)
        {
            currentScoreText.text = $"{currentScore}";
        }
        else
        {
            Debug.LogWarning("Current score text component is missing");
        }

        if (highScoreText != null)
        {
            int highScore = questionSetScores.ContainsKey(currentSetId) ?
                questionSetScores[currentSetId].Max(s => s.highScore) : 0;
            highScoreText.text = $"{highScore}";
        }
        else
        {
            Debug.LogWarning("High score text component is missing");
        }
    }

    public void ResetScore()
    {
        currentScore = 0;
        currentStreak = 0;
        UpdateScoreDisplay();
        Debug.Log("Score reset");
    }

    // Getter for current score
    public int GetCurrentScore()
    {
        return currentScore;
    }

    // Getter for high score of current set
    public int GetHighScore()
    {
        if (!questionSetScores.ContainsKey(currentSetId))
            return 0;
        return questionSetScores[currentSetId].Max(s => s.highScore);
    }

    // Method to check if manager is initialized
    public bool IsInitialized()
    {
        return isInitialized;
    }
}
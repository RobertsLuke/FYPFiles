using System;
using System.Collections.Generic;

namespace YVTC.Data
{
    [Serializable]
    public class UserData
    {
        public string userId;
        public List<string> activeStudySets = new List<string>();
        public List<string> inactiveStudySets = new List<string>();
        public DateTime lastLogin;
        public List<string> selectedStudySets = new List<string>();
        public ProfileData profile = new ProfileData();
        public ProgressData progress = new ProgressData();
        public SettingsData settings = new SettingsData();
        public StatisticsData statistics = new StatisticsData();
        public DateTime lastStudyDate;
        public DateTime updatedAt;
    }

    [Serializable]
    public class ProfileData
    {
        public int dailyGoal;
        public string displayName;
        public string email;
        public string firstName;
        public string lastName;
        public string preferredStudyTime;
    }

    [Serializable]
    public class ProgressData
    {
        public Dictionary<string, StudySetProgress> studySetProgress = new Dictionary<string, StudySetProgress>();
    }

    [Serializable]
    public class StudySetProgress
    {
        public float averageResponseTime;
        public List<string> completedQuestions = new List<string>();
        public int correctAnswers;
        public DateTime lastAccessed;
        public float masteryLevel;
        public DateTime startDate;
        public int totalAttempts;
        public Dictionary<string, QuestionMetrics> questionMetrics = new Dictionary<string, QuestionMetrics>();
    }

    [Serializable]
    public class SettingsData
    {
        public bool dailyReminder = true;
        public bool darkMode = false;
        public string reminderTime = "09:00";
        public bool soundEffects = true;
        public bool weeklyReport = true;
    }

    [Serializable]
    public class StatisticsData
    {
        public float averageSessionLength;
        public PreferredStudyTimes preferredStudyTimes = new PreferredStudyTimes();
        public int totalCorrect;
        public int totalQuestions;
        public float totalStudyTime;
        public Streaks streaks = new Streaks();
        public List<StudySession> history = new List<StudySession>();
    }

    [Serializable]
    public class StudySetData
    {
        public string setId;
        public List<QuestionDataStorage> questions;
        public long lastUpdated;
        public string title;
    }

    [Serializable]
    public class PreferredStudyTimes
    {
        public int morning;
        public int afternoon;
        public int evening;
    }

    [Serializable]
    public class Streaks
    {
        public int best;
        public int current;
    }

    [Serializable]
    public class QuestionMetrics
    {
        public string questionId;
        public List<AttemptData> attempts = new List<AttemptData>();
        public float easeFactor = 2.5f;
        public int interval = 1;
        public DateTime nextReviewDate;
        public float mastery;
    }

    [Serializable]
    public class AttemptData
    {
        public DateTime timestamp;
        public int rating;
        public bool wasCorrect;
        public float responseTime;
    }

    [Serializable]
    public class StudySession
    {
        public DateTime timestamp;
        public float duration;
        public int questionsAttempted;
        public int correctAnswers;
    }
}
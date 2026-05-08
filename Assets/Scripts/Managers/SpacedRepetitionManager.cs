using UnityEngine;
using System;
using System.Collections.Generic;
using System.Linq;
using YVTC.Data;
using System.Threading.Tasks;

namespace YVTC.Managers 
{
    public class SpacedRepetitionManager : MonoBehaviour
    {
        private static SpacedRepetitionManager instance;
        
        public static SpacedRepetitionManager Instance
        {
            get
            {
                if (instance == null)
                {
                    instance = FindFirstObjectByType<SpacedRepetitionManager>();
                    if (instance == null)
                    {
                        GameObject go = new GameObject("SpacedRepetitionManager");
                        instance = go.AddComponent<SpacedRepetitionManager>();
                        DontDestroyOnLoad(go);
                    }
                }
                return instance;
            }
        }

        public float CalculateNextInterval(QuestionMetrics metrics, int rating, bool wasCorrect)
        {
            // SM-2 algorithm implementation
            if (rating < 3 || !wasCorrect)
            {
                metrics.interval = 1;
                metrics.mastery = Mathf.Max(0f, metrics.mastery - 0.1f);  // Decrease mastery on poor performance
            }
            else
            {
                if (metrics.interval == 1)
                    metrics.interval = 6;
                else
                    metrics.interval = (int)(metrics.interval * metrics.easeFactor);
                
                metrics.mastery = Mathf.Min(1f, metrics.mastery + 0.1f);  // Increase mastery on good performance
            }

            metrics.easeFactor = metrics.easeFactor + (0.1f - (5 - rating) * (0.08f + (5 - rating) * 0.02f));
            metrics.easeFactor = Mathf.Max(1.3f, metrics.easeFactor);

            return metrics.interval;
        }

        public async Task<List<QuestionDataStorage>> OptimizeQuestionQueue(
            List<QuestionDataStorage> questions,
            string userId,
            string studySetId)
        {
            var orderedQuestions = new List<KeyValuePair<QuestionDataStorage, float>>();

            foreach (var question in questions)
            {
                var metrics = await LocalStorageManager.Instance.GetQuestionMetrics(
                    userId,
                    studySetId,
                    question.id
                );

                float priority = CalculateQuestionPriority(metrics);
                orderedQuestions.Add(new KeyValuePair<QuestionDataStorage, float>(question, priority));
            }

            return orderedQuestions
                .OrderByDescending(q => q.Value)
                .Select(q => q.Key)
                .ToList();
        }

        private float CalculateQuestionPriority(QuestionMetrics metrics)
        {
            float priority = 0;

            // Past due questions get highest priority
            if (metrics.nextReviewDate <= DateTime.Now)
                priority += 100;
            
            // Low mastery increases priority
            priority += (1 - metrics.mastery) * 50;
            
            // Recent performance affects priority
            if (metrics.attempts.Any())
            {
                var recentAttempts = metrics.attempts.TakeLast(5).ToList();
                float errorRate = recentAttempts.Count(a => !a.wasCorrect) / (float)recentAttempts.Count();
                priority += errorRate * 25;
            }
            else
            {
                // If no attempts, give it medium-high priority
                priority += 75f;
            }
            
            return priority;
        }

        public QuestionMetrics InitializeQuestionMetrics(string questionId)
        {
            return new QuestionMetrics
            {
                questionId = questionId,
                attempts = new List<AttemptData>(),
                easeFactor = 2.5f,
                interval = 1,
                nextReviewDate = DateTime.Now,
                mastery = 0f
            };
        }
    }
}
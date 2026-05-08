using System;

namespace YVTC.Data
{
    [Serializable]
    public class PendingSetChange
    {
        public string SetId { get; set; }
        public bool IsActivating { get; set; }
    }

public class PendingRatingChange
{
    public string QuestionId { get; set; }
    public int Rating { get; set; }
    public bool WasCorrect { get; set; }
    public string Timestamp { get; set; }  // Change to string
    public float ResponseTime { get; set; }
}
}
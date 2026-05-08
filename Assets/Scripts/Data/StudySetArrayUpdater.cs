using Firebase.Firestore;
using System.Collections.Generic;
using UnityEngine;
using System.Threading.Tasks;
using UnityEngine.UI;
using Firebase.Auth;

public class StudySetArrayUpdater : MonoBehaviour
{
    private FirebaseFirestore db;
    private Button button;

    private void Start()
    {
        db = FirebaseFirestore.DefaultInstance;
        button = GetComponent<Button>();
        
        if (button != null)
        {
            button.onClick.AddListener(OnUpdateArraysButtonClick);
        }
    }

    public void OnUpdateArraysButtonClick()
    {
        string userId = FirebaseAuth.DefaultInstance.CurrentUser?.UserId;
        if (!string.IsNullOrEmpty(userId))
        {
            UpdateStudySetArrays(userId);
        }
        else
        {
            Debug.LogWarning("No user is currently logged in");
        }
    }

    private async Task UpdateStudySetArrays(string userId)
    {
        try
        {
            List<string> activeStudySets = new List<string>
            {
                "8FTahkSzjQvOI5YoIYP9",
                "hcjOCm9NEtErt0nQIB2S"
            };

            List<string> inactiveStudySets = new List<string>
            {
                "sJADguhTbT9nPieR1InS"
            };

            DocumentReference userRef = db.Collection("users").Document(userId);
            Dictionary<string, object> updates = new Dictionary<string, object>
            {
                { "activeStudySets", activeStudySets },
                { "inactiveStudySets", inactiveStudySets }
            };

            await userRef.UpdateAsync(updates);
            Debug.Log($"Successfully updated study set arrays for user: {userId}");
        }
        catch (System.Exception e)
        {
            Debug.LogError($"Error updating study set arrays: {e.Message}");
        }
    }

    private void OnDestroy()
    {
        if (button != null)
        {
            button.onClick.RemoveListener(OnUpdateArraysButtonClick);
        }
    }
}
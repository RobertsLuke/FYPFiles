using UnityEngine;
using TMPro;
using Firebase.Auth;
using Firebase.Firestore;
using System.Threading.Tasks;
using System;
using System.IO;
using System.Collections.Generic; 
using YVTC.Managers;
using YVTC.Data; 

public class LoginButtonHandler : MonoBehaviour
{
   [Header("UI References")]
   [SerializeField] private GameObject emailInputObject;
   [SerializeField] private GameObject passwordInputObject;
   [SerializeField] private GameObject submitButtonObject;
   [SerializeField] private GameObject feedbackTextObject;
   [SerializeField] private GameObject loginPanel;
   [SerializeField] private GameObject loginButtonObject;
   [SerializeField] private GameObject tryMeButtonObject;
   [SerializeField] private GameObject letsGoButtonObject;
   [SerializeField] private GameObject resetButtonObject;
   [SerializeField] private GameObject orTextObject;

   private TMP_InputField emailInputField;
   private TMP_InputField passwordInputField;
   private UnityEngine.UI.Button submitButton;
   private UnityEngine.UI.Button loginButton;
   private UnityEngine.UI.Button tryMeButton;
   private TMP_Text feedbackText;

   private FirebaseAuth auth;
   private FirebaseFirestore db;

   private ButtonAnimations loginAnim;
   private ButtonAnimations tryMeAnim;
   private ButtonAnimations letsGoAnim;
   private ButtonAnimations resetAnim;
   private ButtonAnimations orTextAnim;

   private void Start()
   {
       InitializeFirebase();
       SetupUIComponents();
       SetupButtonListeners();
   }

   private void InitializeFirebase()
   {
       auth = FirebaseAuth.DefaultInstance;
       db = FirebaseFirestore.DefaultInstance;
   }

   private void SetupUIComponents()
   {
       emailInputField = emailInputObject.GetComponent<TMP_InputField>();
       passwordInputField = passwordInputObject.GetComponent<TMP_InputField>();
       submitButton = submitButtonObject.GetComponent<UnityEngine.UI.Button>();
       loginButton = loginButtonObject.GetComponent<UnityEngine.UI.Button>();
       tryMeButton = tryMeButtonObject.GetComponent<UnityEngine.UI.Button>();
       feedbackText = feedbackTextObject.GetComponent<TMP_Text>();

       loginAnim = loginButtonObject.GetComponent<ButtonAnimations>();
       tryMeAnim = tryMeButtonObject.GetComponent<ButtonAnimations>();
       letsGoAnim = letsGoButtonObject.GetComponent<ButtonAnimations>();
       resetAnim = resetButtonObject.GetComponent<ButtonAnimations>();
       orTextAnim = orTextObject.GetComponent<ButtonAnimations>();
   }

   private void SetupButtonListeners()
   {
       if (submitButton != null)
       {
           submitButton.onClick.AddListener(OnSubmitClicked);
       }

       if (loginButton != null)
       {
           loginButton.onClick.AddListener(ShowLoginPanel);
       }
   }

   private void ShowLoginPanel()
   {
       if (loginPanel != null)
       {
           var anim = loginPanel.GetComponent<ButtonAnimations>();
           if (anim != null)
           {
               loginPanel.SetActive(true);
               anim.ScaleInAnimation();
           }
           else
           {
               loginPanel.SetActive(true);
           }
       }
   }

   private async void OnSubmitClicked()
   {
       // TESTING: Hardcoded credentials
       // string email = "roberts.lukearthur@gmail.com";
       // string password = "testtest";

       // UNCOMMENT FOR PRODUCTION:
       string email = emailInputField.text.Trim();
       string password = passwordInputField.text.Trim();

       if (string.IsNullOrEmpty(email) || string.IsNullOrEmpty(password))
       {
           UpdateFeedback("Please enter both email and password.");
           return;
       }

       await SignIn(email, password);
   }

private async Task SignIn(string email, string password)
{
    try
    {
        FirebaseUser user = (await auth.SignInWithEmailAndPasswordAsync(email, password)).User;

        if (user != null)
        {
            // Clear any trial user data first
            try 
            {
                string trialFilePath = System.IO.Path.Combine(Application.persistentDataPath, "UserData", "trial_user.json");
                if (System.IO.File.Exists(trialFilePath))
                {
                    System.IO.File.Delete(trialFilePath);
                    Debug.Log("Cleared existing trial user data upon login");
                }

                // Also clear any trial study sets
                string userDataPath = System.IO.Path.Combine(Application.persistentDataPath, "UserData");
                if (Directory.Exists(userDataPath))
                {
                    var trialFiles = Directory.GetFiles(userDataPath, "trial_*.json");
                    foreach (var file in trialFiles)
                    {
                        File.Delete(file);
                        Debug.Log($"Deleted trial file: {file}");
                    }
                }
            }
            catch (Exception ex)
            {
                Debug.LogError($"Error clearing trial data: {ex.Message}");
                // Continue with login process even if clearing trial data fails
            }

            Debug.Log($"User logged in: {user.Email}, UID: {user.UserId}");
            await SyncUserData(user.UserId);
            CloseLoginPanelWithAnimation();
            ShowPostLoginUI();
        }
    }
    catch (AggregateException ex)
    {
        foreach (var innerException in ex.InnerExceptions)
        {
            Debug.LogError($"Firebase Error: {innerException.Message}");
        }
        UpdateFeedback("Login Failed. Please check your email and password.");
    }
    catch (Exception ex)
    {
        Debug.LogError($"Login Failed: {ex.Message}");
        UpdateFeedback("An unexpected error occurred.");
    }
}

   private async Task SyncUserData(string userId)
   {
       try
       {
           var userDoc = await db.Collection("users").Document(userId).GetSnapshotAsync();
           
           if (userDoc.Exists)
           {
               var localUserData = await LocalStorageManager.Instance.LoadUserData(userId);
               
               if (localUserData == null)
               {
                   var newUserData = new UserData
                   {
                       userId = userId,
                       profile = new ProfileData
                       {
                           displayName = userDoc.GetValue<string>("profile.displayName", ServerTimestampBehavior.None)
                       },
                       updatedAt = DateTime.UtcNow
                   };
                   
                   await LocalStorageManager.Instance.SaveUserData(newUserData);
                   UpdateFeedback($"Welcome, {newUserData.profile.displayName}!");
               }
               else
               {
                   string displayName = userDoc.GetValue<string>("profile.displayName", ServerTimestampBehavior.None);
                   
                   localUserData.profile.displayName = displayName;
                   localUserData.updatedAt = DateTime.UtcNow;
                   
                   await LocalStorageManager.Instance.SaveUserData(localUserData);
                   UpdateFeedback($"Welcome back, {displayName}!");
               }
           }
           else
           {
               await CreateNewUserProfile(userId);
           }
       }
       catch (Exception ex)
       {
           Debug.LogError($"Error syncing user data: {ex.Message}");
       }
   }


    private async Task CreateNewUserProfile(string userId)
    {
        var newUserData = new UserData
        {
            userId = userId,
            profile = new ProfileData(),
            lastLogin = DateTime.UtcNow,
            updatedAt = DateTime.UtcNow
        };
        
        await LocalStorageManager.Instance.SaveUserData(newUserData);
        UpdateFeedback("Welcome! Please complete your profile.");
    }

   
   private async Task<(string displayName, List<string> activeTopics, List<string> inactiveTopics)> 
   ProcessExistingUser(DocumentSnapshot snapshot)
   {
       string displayName = snapshot.GetValue<string>("profile.displayName", ServerTimestampBehavior.None);
       var activeTopics = snapshot.GetValue<List<string>>("activeStudySets", ServerTimestampBehavior.None) ?? new List<string>();
       var inactiveTopics = snapshot.GetValue<List<string>>("inactiveStudySets", ServerTimestampBehavior.None) ?? new List<string>();

       await LocalStorageManager.Instance.SyncTopicsWithDatabase(
           auth.CurrentUser.UserId,
           activeTopics,
           inactiveTopics, 
           snapshot.GetValue<long>("updatedAt", ServerTimestampBehavior.None)
       );

       return (displayName, activeTopics, inactiveTopics);
   }



   private void UpdateFeedback(string message)
   {
       if (feedbackText != null)
       {
           feedbackText.text = message;
       }
   }

   private void CloseLoginPanelWithAnimation()
   {
       if (loginPanel != null)
       {
           var anim = loginPanel.GetComponent<ButtonAnimations>();
           if (anim != null)
           {
               anim.ScaleOutAnimation();
               Invoke(nameof(DeactivateLoginPanel), anim.GetAnimationDuration());
           }
           else
           {
               loginPanel.SetActive(false);
           }
       }
   }

   private void DeactivateLoginPanel()
   {
       loginPanel.SetActive(false);
   }

private async void ShowPostLoginUI()
{
    Debug.Log("Starting post-login UI update");
    try 
    {
        // Hide login-related UI
        if (loginButtonObject != null) loginButtonObject.SetActive(false);
        if (tryMeButtonObject != null) tryMeButtonObject.SetActive(false);
        if (letsGoButtonObject != null) letsGoButtonObject.SetActive(false);
        if (resetButtonObject != null) resetButtonObject.SetActive(false);
        if (orTextObject != null) orTextObject.SetActive(false);

        // Get reference to required manager
        var topicManager = FindObjectOfType<TopicSelectionManager>();
        
        if (topicManager != null)
        {
            Debug.Log("Found TopicSelectionManager, refreshing study sets");
            await topicManager.RefreshStudySets();
        }
        else 
        {
            Debug.LogError("Could not find TopicSelectionManager in scene - topic selection will not be available");
        }

        // Even if topic loading fails, ensure UI is updated appropriately
        var homeSceneManager = FindObjectOfType<HomeSceneManager>();
        if (homeSceneManager != null)
        {
            Debug.Log("Found HomeSceneManager, showing topic buttons");
            homeSceneManager.ShowTopicButtons();
        }
        else 
        {
            Debug.LogError("Could not find HomeSceneManager in scene - UI may not update correctly");
        }
    }
    catch (Exception e)
    {
        Debug.LogError($"Error during post-login UI setup: {e.Message}");
        // Could add UI feedback here if needed
    }
}

   private void HideButton(GameObject button, ButtonAnimations anim)
   {
       if (anim != null)
       {
           anim.ScaleOutAnimation();
           Invoke(nameof(DeactivateButton), anim.GetAnimationDuration());
       }
       else
       {
           button.SetActive(false);
       }
   }

   private void DeactivateButton()
   {
       // Placeholder for Invoke to deactivate buttons after animations
   }

   private bool HasCachedData()
   {
       return LocalStorageManager.Instance.HasUserTopics();
   }

   private void OnDestroy()
   {
       if (submitButton != null)
       {
           submitButton.onClick.RemoveListener(OnSubmitClicked);
       }

       if (loginButton != null)
       {
           loginButton.onClick.RemoveListener(ShowLoginPanel);
       }
   }
}
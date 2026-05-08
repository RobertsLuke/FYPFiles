using Firebase;
using Firebase.Extensions;
using UnityEngine;

public class FirebaseInitializer : MonoBehaviour
{
    void Start()
    {
        // Check and fix Firebase dependencies
        FirebaseApp.CheckAndFixDependenciesAsync().ContinueWithOnMainThread(task => {
            if (task.Result == DependencyStatus.Available)
            {
                // Firebase is ready to use
                Debug.Log("Firebase is ready to use!");

                // Set the database URL
                FirebaseApp.DefaultInstance.Options.DatabaseUrl = new System.Uri("https://youvsthechu.firebasedatabase.app/");
                Debug.Log("Database URL set: https://youvsthechu.firebasedatabase.app/");
            }
            else
            {
                Debug.LogError($"Could not resolve Firebase dependencies: {task.Result}");
            }
        });
    }
}

using UnityEngine;
using UnityEngine.UI;
using Firebase.Auth;
using UnityEngine.SceneManagement;
using System;
using DG.Tweening;

public class SignOutButton : MonoBehaviour
{
    [Header("Optional Components")]
    [SerializeField] private ButtonAnimations buttonAnimation;
    [SerializeField] private float animationDuration = 0.25f;
    [SerializeField] private bool debugMode = false;
    [SerializeField] private GameObject settingsPanel;
    [SerializeField] private HomeSceneManager homeSceneManager;

    private Button signOutButton;

    private void Start()
    {
        signOutButton = GetComponent<Button>();
        if (signOutButton == null)
        {
            Debug.LogError("SignOutButton requires a Button component!");
            return;
        }

        signOutButton.onClick.AddListener(HandleSignOut);

        if (buttonAnimation == null)
        {
            buttonAnimation = GetComponent<ButtonAnimations>();
        }

        if (homeSceneManager == null)
        {
            homeSceneManager = FindObjectOfType<HomeSceneManager>();
            if (homeSceneManager == null)
            {
                Debug.LogError("HomeSceneManager reference is required!");
            }
        }
    }

    private void HandleSignOut()
    {
        if (debugMode) Debug.Log("Sign out requested");

        try
        {
            FirebaseAuth.DefaultInstance.SignOut();
            if (debugMode) Debug.Log("User signed out successfully");

            if (settingsPanel != null)
            {
                settingsPanel.SetActive(false);
            }
            else if (debugMode)
            {
                Debug.LogWarning("Settings panel reference is missing!");
            }

            if (buttonAnimation != null)
            {
                buttonAnimation.ScaleOutAnimation();
                DOVirtual.DelayedCall(animationDuration, () => homeSceneManager.UIReset());
            }
            else
            {
                homeSceneManager.UIReset();
            }
        }
        catch (Exception e)
        {
            Debug.LogError($"Error during sign out: {e.Message}");
        }
    }

    private void OnDestroy()
    {
        if (signOutButton != null)
        {
            signOutButton.onClick.RemoveListener(HandleSignOut);
        }
        DOTween.Kill(this);
    }
}
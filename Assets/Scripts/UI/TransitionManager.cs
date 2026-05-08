using UnityEngine;
using UnityEngine.UI;
using UnityEngine.SceneManagement;
using System.Collections;

namespace YVTC.Managers
{
    public class TransitionManager : MonoBehaviour
    {
        public static TransitionManager Instance { get; private set; }

        [Header("Transition Settings")]
        [SerializeField] private float fadeDuration = 1f;
        [SerializeField] private Color fadeColor = Color.black;
        
        [Header("References")]
        [SerializeField] private Canvas transitionCanvas;
        [SerializeField] private Image fadeImage;

        private bool isTransitioning = false;

        private void Awake()
        {
            // Singleton pattern setup
            if (Instance == null)
            {
                Instance = this;
                DontDestroyOnLoad(gameObject);
                SetupTransitionCanvas();
            }
            else
            {
                Destroy(gameObject);
                return;
            }
        }

        private void SetupTransitionCanvas()
        {
            // Ensure the canvas is set up correctly
            if (transitionCanvas == null)
            {
                Debug.LogError("TransitionCanvas not assigned!");
                return;
            }

            // Configure the canvas
            transitionCanvas.renderMode = RenderMode.ScreenSpaceOverlay;
            transitionCanvas.sortingOrder = 9999; // Ensure it renders on top
            
            // Configure the fade image
            if (fadeImage != null)
            {
                // Start fully faded and fade out
                fadeImage.color = new Color(fadeColor.r, fadeColor.g, fadeColor.b, 1f);
                StartCoroutine(FadeOut());
            }
        }

        public void LoadHomeScene()
        {
            StartCoroutine(TransitionToScene("HomeScene"));
        }

        public void LoadLevelScene()
        {
            StartCoroutine(TransitionToScene("LevelScene"));
        }

        public void LoadGameScene()
        {
            StartCoroutine(TransitionToScene("GameScene"));
        }

        private IEnumerator TransitionToScene(string sceneName)
        {
            if (isTransitioning) yield break;
            isTransitioning = true;

            // Fade to black
            yield return StartCoroutine(FadeIn());

            // Start loading the new scene but don't allow it to activate yet
            AsyncOperation asyncLoad = SceneManager.LoadSceneAsync(sceneName);
            asyncLoad.allowSceneActivation = false;

            // Wait until the fade is completely black AND the scene is ready
            while (asyncLoad.progress < 0.9f)
            {
                yield return null;
            }

            // Wait for an extra fraction of a second while fully black to ensure smoothness
            yield return new WaitForSeconds(0.1f);

            // Only now activate the new scene
            asyncLoad.allowSceneActivation = true;

            // Wait until the scene is fully loaded before starting the fade out
            while (!asyncLoad.isDone)
            {
                yield return null;
            }

            // Add a tiny pause while black before fading in
            yield return new WaitForSeconds(0.1f);

            // Fade from black
            yield return StartCoroutine(FadeOut());

            isTransitioning = false;
        }

        private IEnumerator FadeIn()
        {
            float elapsedTime = 0f;
            Color currentColor = fadeImage.color;

            while (elapsedTime < fadeDuration)
            {
                elapsedTime += Time.deltaTime;
                float alpha = Mathf.Clamp01(elapsedTime / fadeDuration);
                fadeImage.color = new Color(fadeColor.r, fadeColor.g, fadeColor.b, alpha);
                yield return null;
            }

            // Ensure we end up fully faded
            fadeImage.color = new Color(fadeColor.r, fadeColor.g, fadeColor.b, 1f);
        }

        private IEnumerator FadeOut()
        {
            float elapsedTime = 0f;
            Color currentColor = fadeImage.color;

            while (elapsedTime < fadeDuration)
            {
                elapsedTime += Time.deltaTime;
                float alpha = 1f - Mathf.Clamp01(elapsedTime / fadeDuration);
                fadeImage.color = new Color(fadeColor.r, fadeColor.g, fadeColor.b, alpha);
                yield return null;
            }

            // Ensure we end up fully transparent
            fadeImage.color = new Color(fadeColor.r, fadeColor.g, fadeColor.b, 0f);
        }

        // Public method to manually trigger a fade (useful for other transitions)
        public void FadeToBlack(System.Action onComplete = null)
        {
            StartCoroutine(FadeToBlackRoutine(onComplete));
        }

        private IEnumerator FadeToBlackRoutine(System.Action onComplete)
        {
            yield return StartCoroutine(FadeIn());
            onComplete?.Invoke();
        }

        public void FadeFromBlack(System.Action onComplete = null)
        {
            StartCoroutine(FadeFromBlackRoutine(onComplete));
        }

        private IEnumerator FadeFromBlackRoutine(System.Action onComplete)
        {
            yield return StartCoroutine(FadeOut());
            onComplete?.Invoke();
        }
    }
}
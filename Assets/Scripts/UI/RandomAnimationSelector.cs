
using UnityEngine;
using System;
using System.Collections;

public class AnimationSequencer : MonoBehaviour {
    [Header("Settings")]
    public string[] animationNames;
    public float minDelay = 3f;
    public float maxDelay = 5f;
    public bool debugMode = false;
    
    private Animator animator;
    private string lastPlayed = "";
    private bool isPlaying = false;
    private bool isAnimationComplete = true;

    void Start() {
        animator = GetComponent<Animator>();
        StartCoroutine(PlaySequence());
    }
    
    void DebugLog(string message, string color = "white") {
        if (debugMode) {
            Debug.Log($"<color={color}>[AnimSequencer] {message}</color>");
        }
    }
    
    IEnumerator WaitForAnimationComplete(string animName) {
        DebugLog($"Waiting for animation '{animName}' to complete", "yellow");
        while (true) {
            AnimatorStateInfo stateInfo = animator.GetCurrentAnimatorStateInfo(0);
            if (stateInfo.IsName(animName)) {
                DebugLog($"Animation progress: {stateInfo.normalizedTime:F2}", "cyan");
                if (stateInfo.normalizedTime >= 1.0f) {
                    isAnimationComplete = true;
                    DebugLog($"Animation '{animName}' completed", "green");
                    break;
                }
            }
            yield return null;
        }
    }
    
    IEnumerator PlaySequence() {
        while (true) {
            if (!isPlaying && isAnimationComplete && animationNames.Length > 0) {
                float delay = UnityEngine.Random.Range(minDelay, maxDelay);
                DebugLog($"Waiting {delay:F2} seconds before next animation", "gray");
                yield return new WaitForSeconds(delay);
                
                int lastIndex = Array.IndexOf(animationNames, lastPlayed);
                DebugLog($"Last played animation index: {lastIndex}", "blue");
                
                int newIndex;
                if (animationNames.Length < 2) {
                    newIndex = 0;
                    DebugLog("Only one animation available", "white");
                } else {
                    newIndex = UnityEngine.Random.Range(0, animationNames.Length - 1);
                    if (newIndex >= lastIndex) newIndex++;
                    DebugLog($"Selected new animation index: {newIndex}", "blue");
                }
                
                string nextAnim = animationNames[newIndex];
                DebugLog($"Starting animation '{nextAnim}'", "green");
                isPlaying = true;
                isAnimationComplete = false;
                animator.Play(nextAnim);
                lastPlayed = nextAnim;
                
                StartCoroutine(WaitForAnimationComplete(nextAnim));
                yield return new WaitUntil(() => isAnimationComplete);
                DebugLog($"Animation cycle complete for '{nextAnim}'", "magenta");
                isPlaying = false;
            }
            yield return null;
        }
    }
}

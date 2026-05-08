using UnityEngine;
using UnityEngine.UI;
using System.Collections;

public class GrowImageWidth : MonoBehaviour
{
    [SerializeField] private RectTransform imageRect;
    [SerializeField] private float duration = 1f;
    [SerializeField] private float targetWidth = 100f;
    
    private float initialWidth = 0f;
    private Coroutine growthCoroutine;
    private bool isGrowing = false;

    private void Awake()
    {
        if (imageRect == null)
        {
            imageRect = GetComponent<RectTransform>();
        }
        // Start with width of 0
        imageRect.sizeDelta = new Vector2(0, imageRect.sizeDelta.y);
        initialWidth = 0f;
    }

    public void StartGrowth()
    {
        if (!isGrowing)
        {
            if (growthCoroutine != null)
            {
                StopCoroutine(growthCoroutine);
            }
            growthCoroutine = StartCoroutine(GrowWidthOverTime());
        }
    }

    public void Reset()
    {
        if (growthCoroutine != null)
        {
            StopCoroutine(growthCoroutine);
        }
        imageRect.sizeDelta = new Vector2(0, imageRect.sizeDelta.y);
        initialWidth = 0f;
        isGrowing = false;
    }

    private IEnumerator GrowWidthOverTime()
    {
        isGrowing = true;
        float elapsedTime = 0f;

        while (elapsedTime < duration)
        {
            elapsedTime += Time.deltaTime;
            float newWidth = Mathf.Lerp(initialWidth, targetWidth, elapsedTime / duration);
            imageRect.sizeDelta = new Vector2(newWidth, imageRect.sizeDelta.y);
            yield return null;
        }

        imageRect.sizeDelta = new Vector2(targetWidth, imageRect.sizeDelta.y);
        isGrowing = false;
    }
}
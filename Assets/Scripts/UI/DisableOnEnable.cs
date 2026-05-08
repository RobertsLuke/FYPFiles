using UnityEngine;

public class DisableOnEnable : MonoBehaviour
{
    [SerializeField] private GameObject objectToDisable;

    void Start()
    {
        if (objectToDisable != null)
        {
            objectToDisable.SetActive(false);
        }
    }
}
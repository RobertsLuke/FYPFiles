using UnityEngine;

namespace YVTC.Managers
{
    public class GameLoader : MonoBehaviour
    {
        [SerializeField] private GameObject transitionManagerPrefab;
        
        private void Awake()
        {
            InitializeManagers();
        }

        private void InitializeManagers()
        {
            // Check if TransitionManager already exists
            if (TransitionManager.Instance == null)
            {
                if (transitionManagerPrefab != null)
                {
                    Instantiate(transitionManagerPrefab);
                }
                else
                {
                    Debug.LogError("TransitionManager prefab not assigned to GameLoader!");
                }
            }
        }
    }
}
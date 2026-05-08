using UnityEngine;
using UnityEngine.UI;
using System;
using System.Threading.Tasks;

namespace YVTC.UI
{
   public class OptimizeButton : MonoBehaviour
   {
       [SerializeField] private Button button;
       private TopicSelectionManager topicManager;

       private void Start()
       {
           Debug.Log("OptimizeButton started");
           
           // Get references
           if (button == null)
           {
               button = GetComponent<Button>();
           }

           topicManager = FindFirstObjectByType<TopicSelectionManager>();

           if (button != null)
           {
               Debug.Log("Found button component");
               button.onClick.AddListener(() => {
                   Debug.Log("Optimize button clicked");
                   OnOptimizeButtonClicked();
               });
           }
           else
           {
               Debug.LogError("No button component found!");
           }
       }

       private async void OnOptimizeButtonClicked()
       {
           if (button != null)
           {
               button.interactable = false; // Disable button while processing
           }

           try 
           {
               if (topicManager != null)
               {
                   Debug.Log("Starting optimization process...");
                   await topicManager.OptimizeStudySets();
                   Debug.Log("Optimization completed successfully");
               }
               else
               {
                   Debug.LogError("Could not find TopicSelectionManager");
               }
           }
           catch (Exception e)
           {
               Debug.LogError($"Error during optimization: {e.Message}\nStack trace: {e.StackTrace}");
           }
           finally
           {
               if (button != null)
               {
                   button.interactable = true; // Re-enable button
               }
           }
       }

       private void OnDestroy()
       {
           if (button != null)
           {
               button.onClick.RemoveAllListeners();
           }
       }
   }
}
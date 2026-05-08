// File: Assets/Scripts/Testing/PythonLessonUploader.cs
using UnityEngine;
using Firebase.Firestore;
using Firebase.Auth;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace YVTC.Testing
{
    /// <summary>
    /// Uploads Python Programming Essentials lessons to Firebase as Study Sets.
    /// Run this once to populate the database with Lesson 01 content.
    /// Creates study sets and assigns them to the current user.
    /// </summary>
    public class PythonLessonUploader : MonoBehaviour
    {
        [Header("Settings")]
        [SerializeField] private bool uploadOnStart = false;
        [SerializeField] private bool clearExistingDataFirst = true;

        private FirebaseFirestore db;
        private FirebaseAuth auth;
        private List<string> createdStudySetIds = new List<string>();
        private string currentStudySetId; // Used by CreateQuestion to set the path field

        private void Start()
        {
            db = FirebaseFirestore.DefaultInstance;
            auth = FirebaseAuth.DefaultInstance;

            if (uploadOnStart)
            {
                UploadAllLessons();
            }
        }

        [ContextMenu("Upload Python Lessons")]
        public async void UploadAllLessons()
        {
            Debug.Log("<color=#00ffff>=== Starting Python Lesson Upload ===</color>");

            string userId = auth.CurrentUser?.UserId;
            if (string.IsNullOrEmpty(userId))
            {
                Debug.LogError("No user logged in! Please log in first.");
                return;
            }
            Debug.Log($"Uploading for user: {userId}");

            if (clearExistingDataFirst)
            {
                await ClearExistingData();
            }

            createdStudySetIds.Clear();

            // Upload all 6 worlds as study sets
            await UploadWorld1();
            await UploadWorld2();
            await UploadWorld3();
            await UploadWorld4();
            await UploadWorld5();
            await UploadWorld6();

            // Assign all study sets to the current user
            await AssignStudySetsToUser(userId);

            Debug.Log("<color=#00ff00>=== Python Lesson Upload Complete! ===</color>");
            Debug.Log($"Created {createdStudySetIds.Count} study sets and assigned to user {userId}");
        }

        [ContextMenu("Clear All Firebase Data")]
        public async Task ClearExistingData()
        {
            Debug.Log("<color=#ffff00>Clearing existing Firebase data...</color>");

            try
            {
                // Clear study_sets collection (including questions subcollection)
                var studySets = await db.Collection("study_sets").GetSnapshotAsync();
                foreach (var doc in studySets.Documents)
                {
                    // First delete all questions in the subcollection
                    var questions = await doc.Reference.Collection("questions").GetSnapshotAsync();
                    foreach (var questionDoc in questions.Documents)
                    {
                        await questionDoc.Reference.DeleteAsync();
                    }
                    Debug.Log($"Deleted {questions.Count} questions from {doc.Id}");

                    // Then delete the study set document
                    await doc.Reference.DeleteAsync();
                    Debug.Log($"Deleted study set: {doc.Id}");
                }

                // Clear categories collection (old structure)
                var categories = await db.Collection("categories").GetSnapshotAsync();
                foreach (var cat in categories.Documents)
                {
                    await DeleteDocumentRecursively(cat.Reference);
                }

                Debug.Log("<color=#00ff00>Cleared all existing data</color>");
            }
            catch (System.Exception e)
            {
                Debug.LogError($"Error clearing data: {e.Message}");
            }
        }

        private async Task DeleteDocumentRecursively(DocumentReference docRef)
        {
            string[] subcollections = { "subjects", "topics", "subtopics", "questions" };

            foreach (var subcol in subcollections)
            {
                try
                {
                    var snapshot = await docRef.Collection(subcol).GetSnapshotAsync();
                    foreach (var doc in snapshot.Documents)
                    {
                        await DeleteDocumentRecursively(doc.Reference);
                    }
                }
                catch { /* Collection might not exist */ }
            }

            await docRef.DeleteAsync();
        }

        private async Task AssignStudySetsToUser(string userId)
        {
            Debug.Log($"Assigning {createdStudySetIds.Count} study sets to user {userId}");

            var userRef = db.Collection("users").Document(userId);

            // Update user document with active study sets
            await userRef.SetAsync(new Dictionary<string, object>
            {
                { "activeStudySets", createdStudySetIds },
                { "inactiveStudySets", new List<string>() },
                { "updatedAt", Timestamp.GetCurrentTimestamp() }
            }, SetOptions.MergeAll);

            Debug.Log("<color=#00ff00>Assigned all study sets to user</color>");
        }

        private async Task CreateStudySet(string setId, string title, List<Dictionary<string, object>> questions)
        {
            // Create the study set document (metadata only, no embedded questions)
            var setData = new Dictionary<string, object>
            {
                { "title", title },
                { "questionCount", questions.Count },
                { "createdAt", Timestamp.GetCurrentTimestamp() },
                { "updatedAt", Timestamp.GetCurrentTimestamp() }
            };

            var setRef = db.Collection("study_sets").Document(setId);
            await setRef.SetAsync(setData);

            // Create questions as a subcollection
            var batch = db.StartBatch();
            int batchCount = 0;

            foreach (var question in questions)
            {
                string questionId = question["id"].ToString();
                var questionRef = setRef.Collection("questions").Document(questionId);
                batch.Set(questionRef, question);
                batchCount++;

                // Firestore batch limit is 500
                if (batchCount >= 500)
                {
                    await batch.CommitAsync();
                    batch = db.StartBatch();
                    batchCount = 0;
                }
            }

            // Commit any remaining questions
            if (batchCount > 0)
            {
                await batch.CommitAsync();
            }

            createdStudySetIds.Add(setId);
            Debug.Log($"Created study set: {title} ({setId}) with {questions.Count} questions in subcollection");
        }

        private Dictionary<string, object> CreateQuestion(string questionId, string questionText,
            List<string> options, string correctAnswer, string explanation, int difficulty)
        {
            return new Dictionary<string, object>
            {
                { "id", questionId },
                { "questionText", questionText },
                { "options", options },
                { "correctAnswer", correctAnswer },
                { "explanation", explanation },
                { "difficulty", difficulty },
                { "uiDisplayMode", "multiple-choice-2x2" },
                { "tags", new List<string> { "python", "programming" } },
                { "analytics", new Dictionary<string, object>() },
                { "srMetadata", new Dictionary<string, object>() },
                { "path", $"study_sets/{currentStudySetId}" }
            };
        }

        // ============================================================
        // WORLD 1: First Contact with Code
        // ============================================================
        private async Task UploadWorld1()
        {
            currentStudySetId = "python_world_1";
            var questions = new List<Dictionary<string, object>>();

            // Level 1.1 - The Print Statement
            questions.Add(CreateQuestion("q1_1_1",
                "What does print(\"Hi\") display?",
                new List<string> { "print(\"Hi\")", "Hi", "\"Hi\"", "Error" },
                "Hi",
                "print() displays the text inside the quotes. The quotes themselves are not shown in the output.",
                1));
            questions.Add(CreateQuestion("q1_1_2",
                "Which prints the word Cat?",
                new List<string> { "print(Cat)", "print(\"Cat\")", "Print(\"Cat\")", "print \"Cat\"" },
                "print(\"Cat\")",
                "Text (strings) must be in quotes. print(Cat) without quotes would look for a variable named Cat. Python is case-sensitive so Print won't work. Python 3 requires parentheses.",
                1));
            questions.Add(CreateQuestion("q1_1_3",
                "What are the quotation marks for in print(\"Hello\")?",
                new List<string> { "Decoration", "To mark text/strings", "Optional styling", "To make code run faster" },
                "To mark text/strings",
                "Quotation marks tell Python that the content is text (a string) rather than code or variable names.",
                1));

            // Level 1.2 - Printing Numbers
            questions.Add(CreateQuestion("q1_2_1",
                "What's the difference between print(\"5\") and print(5)?",
                new List<string> { "No difference", "First is text, second is a number", "Second causes an error", "First is bigger" },
                "First is text, second is a number",
                "\"5\" in quotes is a string (text), while 5 without quotes is an integer (number). Both display 5, but they're different types.",
                2));
            questions.Add(CreateQuestion("q1_2_2",
                "Which displays the number 99?",
                new List<string> { "print(99)", "print(\"99\")", "Both work", "Neither works" },
                "Both work",
                "Both will display 99 on the screen. The difference is that print(99) treats it as a number, while print(\"99\") treats it as text.",
                1));
            questions.Add(CreateQuestion("q1_2_3",
                "To do maths later, should you use quotes around numbers?",
                new List<string> { "Yes always", "No, numbers without quotes", "Doesn't matter", "Only for big numbers" },
                "No, numbers without quotes",
                "Numbers used in calculations should not have quotes. \"5\" + \"3\" would give \"53\" (string concatenation), not 8.",
                2));

            // Level 1.3 - Arithmetic in Print
            questions.Add(CreateQuestion("q1_3_1",
                "What does print(10 + 5) display?",
                new List<string> { "10 + 5", "15", "\"15\"", "Error" },
                "15",
                "Python evaluates the expression 10 + 5 first, getting 15, then prints that result.",
                1));
            questions.Add(CreateQuestion("q1_3_2",
                "Which symbol is used for multiplication in Python?",
                new List<string> { "x", "×", "*", "•" },
                "*",
                "Programming languages use the asterisk (*) for multiplication because × looks like the letter x.",
                1));
            questions.Add(CreateQuestion("q1_3_3",
                "What does print(8 / 2) output?",
                new List<string> { "4", "4.0", "8 / 2", "Error" },
                "4.0",
                "Division in Python 3 always returns a float (decimal number), even when the result is a whole number.",
                2));
            questions.Add(CreateQuestion("q1_3_4",
                "What's wrong with print(\"5 + 3\")?",
                new List<string> { "Nothing, but it shows 5 + 3 not 8", "Missing quotes", "Syntax error", "It crashes" },
                "Nothing, but it shows 5 + 3 not 8",
                "When you put an expression in quotes, Python treats it as text and displays it literally instead of calculating it.",
                2));

            // Level 1.4 - Operator Precedence
            questions.Add(CreateQuestion("q1_4_1",
                "What is 2 + 3 * 4?",
                new List<string> { "20", "14", "24", "9" },
                "14",
                "Multiplication happens before addition (BODMAS/PEMDAS). So 3 * 4 = 12, then 2 + 12 = 14.",
                2));
            questions.Add(CreateQuestion("q1_4_2",
                "Which operation happens FIRST in 8 - 2 * 3?",
                new List<string> { "8 - 2", "2 * 3", "Left to right", "Random" },
                "2 * 3",
                "Multiplication has higher precedence than subtraction, so 2 * 3 is calculated first.",
                2));
            questions.Add(CreateQuestion("q1_4_3",
                "How do you force addition to happen first?",
                new List<string> { "Add spaces", "Use brackets ()", "Write it first", "Use capital letters" },
                "Use brackets ()",
                "Brackets (parentheses) have the highest precedence and force operations inside them to happen first.",
                1));
            questions.Add(CreateQuestion("q1_4_4",
                "What is (5 + 5) * 2?",
                new List<string> { "15", "20", "5", "25" },
                "20",
                "Brackets first: 5 + 5 = 10, then 10 * 2 = 20.",
                1));
            questions.Add(CreateQuestion("q1_4_5",
                "What is 12 / 4 + 2?",
                new List<string> { "2", "5.0", "6", "1.5" },
                "5.0",
                "Division happens first: 12 / 4 = 3.0, then 3.0 + 2 = 5.0.",
                2));

            await CreateStudySet("python_world_1", "Python: First Contact with Code", questions);
        }

        // ============================================================
        // WORLD 2: Variables & Memory
        // ============================================================
        private async Task UploadWorld2()
        {
            currentStudySetId = "python_world_2";
            var questions = new List<Dictionary<string, object>>();

            // Level 2.1 - Creating Variables
            questions.Add(CreateQuestion("q2_1_1",
                "What does x = 5 do?",
                new List<string> { "Checks if x equals 5", "Creates a variable x with value 5", "Prints 5", "Causes an error" },
                "Creates a variable x with value 5",
                "The = sign in Python is the assignment operator. It stores the value on the right into the variable on the left.",
                1));
            questions.Add(CreateQuestion("q2_1_2",
                "Which creates a variable called score with value 100?",
                new List<string> { "score == 100", "100 = score", "score = 100", "Score = 100" },
                "score = 100",
                "Variable name goes on the left, value on the right. == is for comparison, not assignment. Score would be a different variable (case-sensitive).",
                1));
            questions.Add(CreateQuestion("q2_1_3",
                "After greeting = \"Hi\", what is stored in greeting?",
                new List<string> { "greeting", "\"Hi\"", "Hi", "Nothing" },
                "Hi",
                "The variable stores the text Hi. The quotes are just syntax to indicate it's a string; they're not part of the stored value.",
                2));

            // Level 2.2 - Using Variables
            questions.Add(CreateQuestion("q2_2_1",
                "If x = 7, what does print(x) display?",
                new List<string> { "x", "7", "\"x\"", "Error" },
                "7",
                "print(x) prints the value stored in variable x, not the letter x. To print the letter, you'd need print(\"x\").",
                1));
            questions.Add(CreateQuestion("q2_2_2",
                "What's the difference between print(name) and print(\"name\")?",
                new List<string> { "No difference", "First prints variable value, second prints the word \"name\"", "Second causes an error", "First is faster" },
                "First prints variable value, second prints the word \"name\"",
                "Without quotes, Python looks for a variable called name. With quotes, it's just the literal text.",
                2));
            questions.Add(CreateQuestion("q2_2_3",
                "If food = \"pizza\", what does print(\"food\") display?",
                new List<string> { "pizza", "food", "\"pizza\"", "Error" },
                "food",
                "The quotes mean Python prints the literal text \"food\", not the value of the variable food.",
                2));

            // Level 2.3 - Variables in Expressions
            questions.Add(CreateQuestion("q2_3_1",
                "If x = 4, what is y after y = x + 2?",
                new List<string> { "4", "6", "x + 2", "Error" },
                "6",
                "Python evaluates x + 2 (which is 4 + 2 = 6) and stores the result in y.",
                1));
            questions.Add(CreateQuestion("q2_3_2",
                "If a = 10 and b = 3, what does print(a - b) show?",
                new List<string> { "a - b", "7", "10 - 3", "Error" },
                "7",
                "The expression a - b is evaluated (10 - 3 = 7) before printing.",
                1));
            questions.Add(CreateQuestion("q2_3_3",
                "If num = 8, what does print(num * num) display?",
                new List<string> { "16", "64", "num * num", "88" },
                "64",
                "num * num is 8 * 8 = 64.",
                1));
            questions.Add(CreateQuestion("q2_3_4",
                "What does result = 10 / 2 store in result?",
                new List<string> { "10 / 2", "5", "5.0", "\"5\"" },
                "5.0",
                "Division in Python 3 always returns a float, so 10 / 2 = 5.0.",
                2));

            // Level 2.4 - Updating Variables
            questions.Add(CreateQuestion("q2_4_1",
                "If x = 5, what is x after x = 10?",
                new List<string> { "5", "10", "15", "Error" },
                "10",
                "Variables can be reassigned. The old value is replaced with the new one.",
                1));
            questions.Add(CreateQuestion("q2_4_2",
                "If n = 3, what is n after n = n + 1?",
                new List<string> { "3", "4", "n + 1", "Error" },
                "4",
                "Python reads the right side first (n + 1 = 3 + 1 = 4), then assigns that value back to n.",
                2));
            questions.Add(CreateQuestion("q2_4_3",
                "What does x = x + 1 mean?",
                new List<string> { "Check if x equals x + 1", "Take current x, add 1, store back in x", "Create two variables", "Error - can't use x twice" },
                "Take current x, add 1, store back in x",
                "This is the increment pattern - a common way to increase a variable's value by 1.",
                2));
            questions.Add(CreateQuestion("q2_4_4",
                "If health = 100, what is health after health = health - 25?",
                new List<string> { "100", "25", "75", "-25" },
                "75",
                "100 - 25 = 75. The new value replaces the old one.",
                1));
            questions.Add(CreateQuestion("q2_4_5",
                "If x = 4, what is x after x = x * x?",
                new List<string> { "4", "8", "16", "Error" },
                "16",
                "x * x = 4 * 4 = 16.",
                2));

            // Level 2.5 - Naming Conventions
            questions.Add(CreateQuestion("q2_5_1",
                "Which is a valid variable name?",
                new List<string> { "1st_place", "first place", "first_place", "first-place" },
                "first_place",
                "Variable names can't start with numbers, can't have spaces, and can't use hyphens. Underscores are allowed.",
                1));
            questions.Add(CreateQuestion("q2_5_2",
                "What naming style does Python recommend for variables?",
                new List<string> { "camelCase", "snake_case", "PascalCase", "ALLCAPS" },
                "snake_case",
                "Python's PEP 8 style guide recommends snake_case for variable and function names.",
                1));
            questions.Add(CreateQuestion("q2_5_3",
                "Which is the BEST variable name for storing a user's email?",
                new List<string> { "x", "data", "user_email", "e" },
                "user_email",
                "Good variable names are descriptive and tell you what the variable contains.",
                1));
            questions.Add(CreateQuestion("q2_5_4",
                "Why is my_age better than a?",
                new List<string> { "It's longer", "It describes what the variable holds", "It runs faster", "No difference" },
                "It describes what the variable holds",
                "Descriptive names make code easier to read and understand.",
                1));
            questions.Add(CreateQuestion("q2_5_5",
                "Which variable name is NOT allowed in Python?",
                new List<string> { "_private", "player2", "class", "MAX_VALUE" },
                "class",
                "class is a reserved keyword in Python and cannot be used as a variable name.",
                2));

            await CreateStudySet("python_world_2", "Python: Variables & Memory", questions);
        }

        // ============================================================
        // WORLD 3: When Things Go Wrong
        // ============================================================
        private async Task UploadWorld3()
        {
            currentStudySetId = "python_world_3";
            var questions = new List<Dictionary<string, object>>();

            // Level 3.1 - Syntax Errors
            questions.Add(CreateQuestion("q3_1_1",
                "What is a syntax error?",
                new List<string> { "A mistake in spelling", "A mistake in the structure/rules of code", "A maths error", "A variable name error" },
                "A mistake in the structure/rules of code",
                "Syntax errors occur when code doesn't follow Python's grammatical rules.",
                1));
            questions.Add(CreateQuestion("q3_1_2",
                "What's wrong with print(\"Hello)?",
                new List<string> { "Wrong function name", "Missing closing quote", "Too many brackets", "Nothing" },
                "Missing closing quote",
                "String literals must have matching opening and closing quotes.",
                1));
            questions.Add(CreateQuestion("q3_1_3",
                "Why does Print(\"Hi\") fail?",
                new List<string> { "Missing quotes", "Python is case-sensitive, should be print", "Missing brackets", "Hi is not defined" },
                "Python is case-sensitive, should be print",
                "Python distinguishes between Print and print. The built-in function is lowercase.",
                1));
            questions.Add(CreateQuestion("q3_1_4",
                "What's wrong with x = 10 +?",
                new List<string> { "Can't use x", "10 is too big", "+ needs a value after it", "Nothing" },
                "+ needs a value after it",
                "Operators need operands on both sides. The expression is incomplete.",
                1));

            // Level 3.2 - Semantic Errors
            questions.Add(CreateQuestion("q3_2_1",
                "What is a NameError?",
                new List<string> { "Your name is wrong", "You used a variable that doesn't exist", "The file name is wrong", "A syntax mistake" },
                "You used a variable that doesn't exist",
                "NameError occurs when you try to use a variable that hasn't been defined yet.",
                1));
            questions.Add(CreateQuestion("q3_2_2",
                "Why does print(score) crash if score isn't defined?",
                new List<string> { "print is broken", "Python doesn't know what score is", "You can't print variables", "Syntax error" },
                "Python doesn't know what score is",
                "Variables must be created (assigned a value) before they can be used.",
                1));
            questions.Add(CreateQuestion("q3_2_3",
                "colour = \"red\" then print(Colour) - why does this fail?",
                new List<string> { "Can't print text", "colour and Colour are different variables", "Red is not a colour", "Syntax error" },
                "colour and Colour are different variables",
                "Python is case-sensitive. colour and Colour are treated as completely different names.",
                2));
            questions.Add(CreateQuestion("q3_2_4",
                "What's the difference between syntax and semantic errors?",
                new List<string> { "Nothing", "Syntax = structure wrong, Semantic = meaning/logic wrong", "Semantic errors are worse", "Syntax errors crash, semantic don't" },
                "Syntax = structure wrong, Semantic = meaning/logic wrong",
                "Syntax errors are grammar mistakes. Semantic errors (like NameError) are about meaning - using things that don't exist or don't make sense.",
                2));
            questions.Add(CreateQuestion("q3_2_5",
                "naame = \"Jo\" then print(name) - what's wrong?",
                new List<string> { "Syntax error", "Typo: naame vs name are different variables", "Can't print strings", "Jo is too short" },
                "Typo: naame vs name are different variables",
                "The variable was created as naame but accessed as name - these are different identifiers.",
                2));

            // Level 3.3 - Reading Error Messages
            questions.Add(CreateQuestion("q3_3_1",
                "What should you look at FIRST in an error message?",
                new List<string> { "The first line", "The middle", "The last line - it describes the error", "Ignore it" },
                "The last line - it describes the error",
                "The last line of a Python error message tells you the type of error and a description of what went wrong.",
                1));
            questions.Add(CreateQuestion("q3_3_2",
                "SyntaxError: EOL while scanning string means?",
                new List<string> { "File ended", "String isn't closed properly", "End Of Loop error", "Too many lines" },
                "String isn't closed properly",
                "EOL = End Of Line. Python reached the end of a line while still looking for the closing quote of a string.",
                2));
            questions.Add(CreateQuestion("q3_3_3",
                "NameError: name 'helo' is not defined tells you?",
                new List<string> { "Python doesn't like hello", "A variable called 'helo' was used but never created", "helo is a bad name", "Syntax error" },
                "A variable called 'helo' was used but never created",
                "The error message shows exactly which name caused the problem - useful for spotting typos.",
                1));
            questions.Add(CreateQuestion("q3_3_4",
                "Why are error messages helpful?",
                new List<string> { "They're not", "They tell you what went wrong and where", "They fix the code for you", "They make code run faster" },
                "They tell you what went wrong and where",
                "Error messages are your guide to debugging - they pinpoint problems and explain what happened.",
                1));
            questions.Add(CreateQuestion("q3_3_5",
                "TypeError usually means?",
                new List<string> { "Typing too fast", "Wrong keyboard", "You mixed incompatible types (like string + number)", "Variable not found" },
                "You mixed incompatible types (like string + number)",
                "TypeError occurs when you try to do something with incompatible data types, like adding a string to a number.",
                2));

            await CreateStudySet("python_world_3", "Python: When Things Go Wrong", questions);
        }

        // ============================================================
        // WORLD 4: Functions - Reusable Code
        // ============================================================
        private async Task UploadWorld4()
        {
            currentStudySetId = "python_world_4";
            var questions = new List<Dictionary<string, object>>();

            // Level 4.1 - Defining a Function
            questions.Add(CreateQuestion("q4_1_1",
                "Which keyword starts a function definition?",
                new List<string> { "function", "def", "func", "define" },
                "def",
                "Python uses 'def' (short for define) to start a function definition.",
                1));
            questions.Add(CreateQuestion("q4_1_2",
                "What's the correct syntax to define a function called hello?",
                new List<string> { "function hello():", "def hello()", "def hello():", "hello() def:" },
                "def hello():",
                "The correct syntax is: def function_name(): with a colon at the end.",
                1));
            questions.Add(CreateQuestion("q4_1_3",
                "Why do we need the colon : at the end?",
                new List<string> { "Decoration", "It tells Python a code block follows", "It's optional", "It ends the function" },
                "It tells Python a code block follows",
                "The colon indicates that an indented block of code will follow on the next lines.",
                2));
            questions.Add(CreateQuestion("q4_1_4",
                "Which is a valid function name?",
                new List<string> { "2fast", "my-func", "say_hello", "def" },
                "say_hello",
                "Function names follow the same rules as variables: can't start with numbers, no hyphens, and can't use keywords.",
                1));
            questions.Add(CreateQuestion("q4_1_5",
                "What does 'def' stand for?",
                new List<string> { "Default", "Define", "Defend", "Definite" },
                "Define",
                "def is short for 'define' - you're defining a new function.",
                1));

            // Level 4.2 - Indentation Matters
            questions.Add(CreateQuestion("q4_2_1",
                "Why is indentation important in Python?",
                new List<string> { "It looks pretty", "It defines what code belongs to a function", "It's optional", "It makes code run faster" },
                "It defines what code belongs to a function",
                "Python uses indentation to determine which lines of code are inside a function, loop, or other block.",
                1));
            questions.Add(CreateQuestion("q4_2_2",
                "How many spaces is standard indentation?",
                new List<string> { "2", "4", "8", "1" },
                "4",
                "PEP 8 (Python's style guide) recommends 4 spaces for indentation.",
                1));
            questions.Add(CreateQuestion("q4_2_3",
                "What happens if you don't indent code inside a function?",
                new List<string> { "Nothing", "It runs anyway", "IndentationError", "It runs faster" },
                "IndentationError",
                "Python requires proper indentation. Missing or inconsistent indentation causes an IndentationError.",
                1));
            questions.Add(CreateQuestion("q4_2_4",
                "In def greet(): followed by '    print(\"Hello\")' then 'print(\"World\")' - which print is inside the function?",
                new List<string> { "Both", "Neither", "Only \"Hello\"", "Only \"World\"" },
                "Only \"Hello\"",
                "Only the indented line (print(\"Hello\")) is inside the function. The non-indented line is outside.",
                2));

            // Level 4.3 - Calling Functions
            questions.Add(CreateQuestion("q4_3_1",
                "How do you call a function named run?",
                new List<string> { "run", "run()", "call run", "def run()" },
                "run()",
                "To call (execute) a function, use its name followed by parentheses: run()",
                1));
            questions.Add(CreateQuestion("q4_3_2",
                "What's the difference between greet and greet()?",
                new List<string> { "No difference", "greet is the function, greet() calls/runs it", "greet() is wrong", "greet runs it" },
                "greet is the function, greet() calls/runs it",
                "Without parentheses, you're just referencing the function. With parentheses, you execute it.",
                2));
            questions.Add(CreateQuestion("q4_3_3",
                "What happens if you write say_hi without ()?",
                new List<string> { "It runs normally", "Nothing happens / shows function object", "Error", "It runs twice" },
                "Nothing happens / shows function object",
                "Without parentheses, you're just referencing the function object, not calling it.",
                2));
            questions.Add(CreateQuestion("q4_3_4",
                "Can you call a function multiple times?",
                new List<string> { "No, only once", "Yes, as many times as you want", "Only twice", "Only in loops" },
                "Yes, as many times as you want",
                "Functions are reusable - that's one of their main benefits. Call them as often as needed.",
                1));
            questions.Add(CreateQuestion("q4_3_5",
                "What happens if you call a function before defining it?",
                new List<string> { "It works fine", "NameError", "It defines automatically", "SyntaxError" },
                "NameError",
                "Python reads code top to bottom. You must define a function before calling it.",
                2));

            // Level 4.4 - Multiple Functions
            questions.Add(CreateQuestion("q4_4_1",
                "Why use multiple functions?",
                new List<string> { "It's required", "To organise code into reusable pieces", "It runs faster", "Python forces you" },
                "To organise code into reusable pieces",
                "Functions help organize code, making it more readable, maintainable, and reusable.",
                1));
            questions.Add(CreateQuestion("q4_4_2",
                "Can a function call another function?",
                new List<string> { "No, never", "Yes", "Only special functions", "Only with import" },
                "Yes",
                "Functions can call other functions. This is a common and powerful pattern.",
                1));
            questions.Add(CreateQuestion("q4_4_3",
                "How should you order your code?",
                new List<string> { "Calls first, definitions after", "Definitions first, calls after", "Doesn't matter", "Alphabetically" },
                "Definitions first, calls after",
                "Define functions before you call them, since Python reads code from top to bottom.",
                1));
            questions.Add(CreateQuestion("q4_4_4",
                "What's the benefit of putting code in functions vs just writing it directly?",
                new List<string> { "None", "You can reuse it by calling the function multiple times", "It's slower but cleaner", "Python requires it" },
                "You can reuse it by calling the function multiple times",
                "Functions let you write code once and use it many times, reducing duplication.",
                1));

            await CreateStudySet("python_world_4", "Python: Functions - Reusable Code", questions);
        }

        // ============================================================
        // WORLD 5: User Interaction
        // ============================================================
        private async Task UploadWorld5()
        {
            currentStudySetId = "python_world_5";
            var questions = new List<Dictionary<string, object>>();

            // Level 5.1 - Getting User Input
            questions.Add(CreateQuestion("q5_1_1",
                "What does input() do?",
                new List<string> { "Prints text", "Waits for user to type something", "Creates a variable", "Does maths" },
                "Waits for user to type something",
                "input() pauses the program and waits for the user to type something and press Enter.",
                1));
            questions.Add(CreateQuestion("q5_1_2",
                "What does input(\"Name: \") display?",
                new List<string> { "Nothing", "Name: (then waits)", "The user's name", "Error" },
                "Name: (then waits)",
                "The string argument to input() is shown as a prompt, then Python waits for user input.",
                1));
            questions.Add(CreateQuestion("q5_1_3",
                "What type of data does input() always return?",
                new List<string> { "Number", "String (text)", "Boolean", "Depends what user types" },
                "String (text)",
                "input() ALWAYS returns a string, even if the user types numbers.",
                2));
            questions.Add(CreateQuestion("q5_1_4",
                "In x = input(\"Go: \"), what gets stored in x?",
                new List<string> { "\"Go: \"", "Whatever the user types", "Nothing", "The word input" },
                "Whatever the user types",
                "The user's response (as a string) is stored in the variable x.",
                1));
            questions.Add(CreateQuestion("q5_1_5",
                "Why put a space at the end of input(\"Name: \")?",
                new List<string> { "Required", "So cursor isn't right next to the colon", "It runs faster", "No reason" },
                "So cursor isn't right next to the colon",
                "The space provides visual separation between the prompt and where the user types.",
                1));

            // Level 5.2 - Type Conversion
            questions.Add(CreateQuestion("q5_2_1",
                "Why does \"5\" + 1 cause an error?",
                new List<string> { "5 is too small", "Can't add string to number", "Missing brackets", "1 should be \"1\"" },
                "Can't add string to number",
                "Python can't add different types together. You need to convert the string to a number first.",
                1));
            questions.Add(CreateQuestion("q5_2_2",
                "What does int(\"7\") return?",
                new List<string> { "\"7\"", "7", "Error", "int7" },
                "7",
                "int() converts a string containing a number into an actual integer.",
                1));
            questions.Add(CreateQuestion("q5_2_3",
                "What does float(\"2.5\") return?",
                new List<string> { "\"2.5\"", "2", "2.5", "Error" },
                "2.5",
                "float() converts a string to a floating-point (decimal) number.",
                1));
            questions.Add(CreateQuestion("q5_2_4",
                "What does int(input(\"Num: \")) do?",
                new List<string> { "Asks for input and converts to integer", "Prints a number", "Causes error", "Nothing" },
                "Asks for input and converts to integer",
                "This combines input() and int() to get a number from the user.",
                2));
            questions.Add(CreateQuestion("q5_2_5",
                "What happens with int(\"hello\")?",
                new List<string> { "Returns 0", "Returns \"hello\"", "ValueError - can't convert", "Returns hello" },
                "ValueError - can't convert",
                "int() can only convert strings that contain valid numbers. \"hello\" isn't a number.",
                2));
            questions.Add(CreateQuestion("q5_2_6",
                "int(3.9) returns?",
                new List<string> { "3.9", "4", "3", "Error" },
                "3",
                "int() truncates (removes) the decimal part - it doesn't round. 3.9 becomes 3.",
                2));

            // Level 5.3 - Input → Process → Output
            questions.Add(CreateQuestion("q5_3_1",
                "What's the typical order in a program?",
                new List<string> { "Output → Process → Input", "Input → Process → Output", "Process → Input → Output", "Random" },
                "Input → Process → Output",
                "Most programs follow this pattern: get data, work with it, show results.",
                1));
            questions.Add(CreateQuestion("q5_3_2",
                "To calculate with user input, you must first:",
                new List<string> { "Print it", "Convert it to a number", "Delete it", "Nothing" },
                "Convert it to a number",
                "Since input() returns a string, you must convert it before doing math.",
                1));
            questions.Add(CreateQuestion("q5_3_3",
                "Why use multiple input() calls?",
                new List<string> { "Required", "To get multiple values from the user", "Runs faster", "No reason" },
                "To get multiple values from the user",
                "Each input() call gets one value. Use multiple calls to gather multiple pieces of data.",
                1));
            questions.Add(CreateQuestion("q5_3_4",
                "What does this print if user enters 5? x = int(input()) then print(x * x)",
                new List<string> { "5", "10", "25", "x * x" },
                "25",
                "5 × 5 = 25. The input is converted to integer, then squared.",
                1));
            questions.Add(CreateQuestion("q5_3_5",
                "What does this output if user enters 10 and 3? a = int(input()) then b = int(input()) then print(a - b)",
                new List<string> { "10", "3", "7", "13" },
                "7",
                "10 - 3 = 7. Two inputs are gathered, then subtracted.",
                1));

            // Level 5.4 - Adding Comments
            questions.Add(CreateQuestion("q5_4_1",
                "What does # do in Python?",
                new List<string> { "Multiplication", "Starts a comment - Python ignores the rest of the line", "Hashtag for social media", "Error" },
                "Starts a comment - Python ignores the rest of the line",
                "The # symbol begins a comment. Everything after it on that line is ignored by Python.",
                1));
            questions.Add(CreateQuestion("q5_4_2",
                "What happens when Python sees # hello world?",
                new List<string> { "Prints hello world", "Error", "Nothing - it's ignored", "Creates variable" },
                "Nothing - it's ignored",
                "Comments are for humans, not computers. Python completely ignores them.",
                1));
            questions.Add(CreateQuestion("q5_4_3",
                "Why write comments?",
                new List<string> { "Make code run faster", "Explain code to yourself and others", "Required by Python", "Look professional" },
                "Explain code to yourself and others",
                "Comments help explain what code does, making it easier to understand and maintain.",
                1));
            questions.Add(CreateQuestion("q5_4_4",
                "Which is a valid Python comment?",
                new List<string> { "// this is a comment", "/* comment */", "# this is a comment", "-- comment" },
                "# this is a comment",
                "Python uses # for single-line comments. // is for JavaScript, /* */ is for C, -- is for SQL.",
                1));
            questions.Add(CreateQuestion("q5_4_5",
                "Where can you put a comment?",
                new List<string> { "Only at the start of a line", "Only at the end of a line", "On its own line or after code on the same line", "Only in functions" },
                "On its own line or after code on the same line",
                "Comments can be on their own line (# comment) or after code (x = 5  # comment).",
                1));

            await CreateStudySet("python_world_5", "Python: User Interaction", questions);
        }

        // ============================================================
        // WORLD 6: Repetition - Loops
        // ============================================================
        private async Task UploadWorld6()
        {
            currentStudySetId = "python_world_6";
            var questions = new List<Dictionary<string, object>>();

            // Level 6.1 - The Range Function
            questions.Add(CreateQuestion("q6_1_1",
                "What does range(5) produce?",
                new List<string> { "1, 2, 3, 4, 5", "0, 1, 2, 3, 4", "0, 1, 2, 3, 4, 5", "5" },
                "0, 1, 2, 3, 4",
                "range(n) starts at 0 and stops BEFORE n. So range(5) gives 0, 1, 2, 3, 4.",
                1));
            questions.Add(CreateQuestion("q6_1_2",
                "How many numbers does range(4) generate?",
                new List<string> { "3", "4", "5", "0" },
                "4",
                "range(4) produces 0, 1, 2, 3 - that's 4 numbers.",
                1));
            questions.Add(CreateQuestion("q6_1_3",
                "What does range(2, 6) produce?",
                new List<string> { "2, 3, 4, 5", "2, 3, 4, 5, 6", "0, 1, 2, 3, 4, 5", "6" },
                "2, 3, 4, 5",
                "range(start, stop) starts at 'start' and stops before 'stop'.",
                2));
            questions.Add(CreateQuestion("q6_1_4",
                "What's the LAST number in range(10)?",
                new List<string> { "10", "9", "11", "0" },
                "9",
                "range(10) stops BEFORE 10, so the last number is 9.",
                1));
            questions.Add(CreateQuestion("q6_1_5",
                "What's the FIRST number in range(5)?",
                new List<string> { "1", "5", "0", "-1" },
                "0",
                "range() starts at 0 by default.",
                1));

            // Level 6.2 - For Loop Basics
            questions.Add(CreateQuestion("q6_2_1",
                "What does for i in range(3): mean?",
                new List<string> { "Create variable i = 3", "Repeat 3 times, i takes values 0, 1, 2", "Count to 3", "Error" },
                "Repeat 3 times, i takes values 0, 1, 2",
                "The loop runs 3 times. Each time, i gets the next value from range(3).",
                1));
            questions.Add(CreateQuestion("q6_2_2",
                "How many times does this print \"Hi\"? for i in range(4): print(\"Hi\")",
                new List<string> { "3", "4", "5", "0" },
                "4",
                "range(4) produces 4 values, so the loop runs 4 times.",
                1));
            questions.Add(CreateQuestion("q6_2_3",
                "What does i represent in a for loop?",
                new List<string> { "Nothing", "The current value from the range", "Always equals 1", "The total count" },
                "The current value from the range",
                "The loop variable (i) takes each value from the range in sequence.",
                1));
            questions.Add(CreateQuestion("q6_2_4",
                "What's wrong with: for i in range(3) then print(i)?",
                new List<string> { "Nothing", "Missing colon after )", "Wrong variable name", "range is wrong" },
                "Missing colon after )",
                "For statements need a colon at the end: for i in range(3):",
                1));
            questions.Add(CreateQuestion("q6_2_5",
                "Can you use any variable name instead of i?",
                new List<string> { "No, must be i", "Yes, any valid name works", "Only single letters", "Only x or i" },
                "Yes, any valid name works",
                "You can use any valid variable name: for num in range(5), for count in range(10), etc.",
                1));

            // Level 6.3 - Customising Ranges
            questions.Add(CreateQuestion("q6_3_1",
                "What does range(1, 5) produce?",
                new List<string> { "1, 2, 3, 4, 5", "1, 2, 3, 4", "0, 1, 2, 3, 4", "5, 4, 3, 2, 1" },
                "1, 2, 3, 4",
                "Start at 1, stop before 5. So: 1, 2, 3, 4.",
                1));
            questions.Add(CreateQuestion("q6_3_2",
                "To count from 1 to 10 (including 10), use:",
                new List<string> { "range(1, 10)", "range(1, 11)", "range(0, 10)", "range(10)" },
                "range(1, 11)",
                "Since the stop value is exclusive, use 11 to include 10.",
                2));
            questions.Add(CreateQuestion("q6_3_3",
                "What does range(3, 3) produce?",
                new List<string> { "Just 3", "3, 3, 3", "Nothing (empty)", "Error" },
                "Nothing (empty)",
                "When start equals stop, there are no values in the range.",
                2));
            questions.Add(CreateQuestion("q6_3_4",
                "What's the output of: for i in range(2, 5): print(i * 2)?",
                new List<string> { "2, 4, 6", "4, 6, 8", "2, 3, 4", "4, 5, 6" },
                "4, 6, 8",
                "i takes values 2, 3, 4. Doubled: 4, 6, 8.",
                2));
            questions.Add(CreateQuestion("q6_3_5",
                "To print 100, 101, 102, you'd use:",
                new List<string> { "range(100, 102)", "range(100, 103)", "range(3)", "range(100, 3)" },
                "range(100, 103)",
                "Start at 100, stop before 103 to get 100, 101, 102.",
                2));

            // Level 6.4 - Loops with User Input
            questions.Add(CreateQuestion("q6_4_1",
                "What does range(n) do if n = 3?",
                new List<string> { "Error", "Same as range(3)", "Prints n", "Creates variable" },
                "Same as range(3)",
                "Variables in range() are replaced with their values. n = 3 means range(n) = range(3).",
                1));
            questions.Add(CreateQuestion("q6_4_2",
                "If user enters 4: x = int(input()) then for i in range(x): print(\"!\")",
                new List<string> { "Prints \"!\" once", "Prints \"!\" 4 times", "Prints 4", "Error" },
                "Prints \"!\" 4 times",
                "range(4) runs the loop 4 times, printing \"!\" each time.",
                1));
            questions.Add(CreateQuestion("q6_4_3",
                "To count from 1 to n (user input), use:",
                new List<string> { "range(n)", "range(1, n)", "range(1, n + 1)", "range(0, n)" },
                "range(1, n + 1)",
                "To include n, you need n + 1 as the stop value since it's exclusive.",
                2));
            questions.Add(CreateQuestion("q6_4_4",
                "If user enters 3: n = int(input()) then for i in range(1, n + 1): print(i * i)",
                new List<string> { "1, 2, 3", "1, 4, 9", "3, 6, 9", "0, 1, 4" },
                "1, 4, 9",
                "i takes values 1, 2, 3. Squared: 1, 4, 9.",
                2));
            questions.Add(CreateQuestion("q6_4_5",
                "Why use n + 1 in range(1, n + 1)?",
                new List<string> { "Python bug", "To include n in the output", "It runs faster", "No reason" },
                "To include n in the output",
                "Since range excludes the stop value, adding 1 ensures n is included.",
                2));
            questions.Add(CreateQuestion("q6_4_6",
                "What's powerful about loops with input?",
                new List<string> { "Nothing special", "User controls how many times code runs", "It's required", "Looks fancy" },
                "User controls how many times code runs",
                "This creates dynamic, flexible programs that adapt to user needs.",
                1));

            await CreateStudySet("python_world_6", "Python: Repetition - Loops", questions);
        }
    }
}

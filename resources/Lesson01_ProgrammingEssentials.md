# Lesson 01: Programming Essentials
## Source: Worksheet 1 - Programming Essentials

---

## Overview

This lesson introduces the fundamental building blocks of Python programming. Players progress through 6 worlds, each focusing on a core concept, with individual levels teaching specific skills.

**Total Structure: 6 Worlds, 21 Levels**

---

## Contents

### World 1: First Contact with Code
*Introduction to output and basic expressions*

| Level | Skill | Description |
|-------|-------|-------------|
| 1.1 | The Print Statement | Output text to the screen using `print("...")` |
| 1.2 | Printing Numbers | Using print to display numerical values |
| 1.3 | Arithmetic in Print | Evaluate expressions inside print (`+`, `-`, `*`, `/`) |
| 1.4 | Operator Precedence | Understanding order of operations (BODMAS/PEMDAS) |

---

### World 2: Variables & Memory
*Storing and manipulating data*

| Level | Skill | Description |
|-------|-------|-------------|
| 2.1 | Creating Variables | Assignment with `=` (name = value) |
| 2.2 | Using Variables | Reference stored values, print them |
| 2.3 | Variables in Expressions | Using variables in calculations (`y = x + 1`) |
| 2.4 | Updating Variables | Reassigning values, incrementing (`my_age = my_age + 1`) |
| 2.5 | Naming Conventions | Valid names, snake_case, meaningful identifiers |

---

### World 3: When Things Go Wrong
*Understanding and fixing errors*

| Level | Skill | Description |
|-------|-------|-------------|
| 3.1 | Syntax Errors | Recognising and fixing structural mistakes (missing quotes, operators) |
| 3.2 | Semantic Errors | Understanding NameError - undefined variables |
| 3.3 | Reading Error Messages | Interpreting Python's feedback to locate problems |

---

### World 4: Functions - Reusable Code
*Organising code into reusable blocks*

| Level | Skill | Description |
|-------|-------|-------------|
| 4.1 | Defining a Function | The `def` keyword, function naming, the colon |
| 4.2 | Indentation Matters | Code blocks and whitespace significance |
| 4.3 | Calling Functions | Executing defined functions with `()` |
| 4.4 | Multiple Functions | Organising code into separate functions |

---

### World 5: User Interaction
*Getting input and producing output*

| Level | Skill | Description |
|-------|-------|-------------|
| 5.1 | Getting User Input | The `input()` function |
| 5.2 | Type Conversion | Converting strings to numbers (`float()`, `int()`) |
| 5.3 | Input → Process → Output | Complete flow: get data, calculate, display result |
| 5.4 | Adding Comments | Documenting code with `#` |

---

### World 6: Repetition - Loops
*Executing code multiple times*

| Level | Skill | Description |
|-------|-------|-------------|
| 6.1 | The Range Function | Generating sequences of numbers |
| 6.2 | For Loop Basics | Iterating through a range, the loop variable |
| 6.3 | Customising Ranges | `range(start, stop)` for flexible counting |
| 6.4 | Loops with User Input | Dynamic loop bounds based on input |

---

## Level Details

*Each level below will be fleshed out with:*
- Learning objectives
- Core concepts explained
- Example code snippets
- Puzzle/challenge ideas
- Success criteria

---

### World 1: First Contact with Code

#### Level 1.1 - The Print Statement

**Concept:** Output text to the screen using `print("...")`

**Learning Objectives:**
- Understand that `print()` displays output to the screen
- Learn that text (strings) must be wrapped in quotation marks
- Successfully write a basic print statement

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 1.1a | "Make the program say Hello" | `print("Hello")` | `Hello` | Text goes inside quotes |
| 1.1b | "Make the program display your name" | `print("Luke")` (any name) | The name they typed | Remember the quotation marks! |
| 1.1c | "Display the message: Welcome to Python" | `print("Welcome to Python")` | `Welcome to Python` | Copy the text exactly |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | What does `print("Hi")` display? | A) print("Hi") B) Hi C) "Hi" D) Error | B | A: That's the code itself. C: Quotes aren't shown. D: It's valid code |
| 2 | Which prints the word Cat? | A) `print(Cat)` B) `print("Cat")` C) `Print("Cat")` D) `print "Cat"` | B | A: No quotes = variable. C: Capital P wrong. D: Missing parentheses |
| 3 | What are the quotation marks for? | A) Decoration B) To mark text/strings C) Optional styling D) To make code run faster | B | Understanding strings vs code |

---

#### Level 1.2 - Printing Numbers

**Concept:** Numbers don't need quotation marks

**Learning Objectives:**
- Understand that numbers can be printed without quotes
- Recognise the difference between `"5"` (text) and `5` (number)
- Print integers and decimals (floats)

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 1.2a | "Display the number 42" | `print(42)` | `42` | Numbers don't need quotes |
| 1.2b | "Display the number 100" | `print(100)` | `100` | Just the number inside parentheses |
| 1.2c | "Display a decimal: 3.14" | `print(3.14)` | `3.14` | Decimals work too! |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | What's the difference between `print("5")` and `print(5)`? | A) No difference B) First is text, second is a number C) Second causes an error D) First is bigger | B | Understanding types |
| 2 | Which displays the number 99? | A) `print(99)` B) `print("99")` C) Both work D) Neither works | C | Both produce visible output of 99, but one is text, one is number |
| 3 | To do maths later, should you use quotes? | A) Yes always B) No, numbers without quotes C) Doesn't matter D) Only for big numbers | B | Foreshadowing arithmetic |

---

#### Level 1.3 - Arithmetic in Print

**Concept:** Python can calculate expressions inside print

**Learning Objectives:**
- Use `+`, `-`, `*`, `/` operators inside print statements
- Understand that Python evaluates expressions before displaying
- Recognise that putting maths in quotes makes it text, not a calculation

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 1.3a | "Make Python calculate 5 + 3" | `print(5 + 3)` | `8` | Put the sum inside print() |
| 1.3b | "Calculate 10 minus 4" | `print(10 - 4)` | `6` | Use the minus sign - |
| 1.3c | "Multiply 6 times 7" | `print(6 * 7)` | `42` | Multiply uses * (star) |
| 1.3d | "Divide 20 by 4" | `print(20 / 4)` | `5.0` | Division uses / (forward slash) |
| 1.3e | "Calculate 100 + 50 - 25" | `print(100 + 50 - 25)` | `125` | Chain operations together |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | What does `print(10 + 5)` display? | A) 10 + 5 B) 15 C) "15" D) Error | B | Python evaluates the expression |
| 2 | Which symbol is used for multiplication? | A) x B) × C) * D) • | C | Programming uses asterisk |
| 3 | What does `print(8 / 2)` output? | A) 4 B) 4.0 C) 8 / 2 D) Error | B | Division returns a float |
| 4 | What's wrong with `print("5 + 3")`? | A) Nothing, but it shows 5 + 3 not 8 B) Missing quotes C) Syntax error D) It crashes | A | Quotes make it text, not maths |

---

#### Level 1.4 - Operator Precedence

**Concept:** Order of operations (BODMAS/PEMDAS) - Multiplication and division happen before addition and subtraction

**Learning Objectives:**
- Understand that `*` and `/` are evaluated before `+` and `-`
- Use brackets `()` to force a specific order of operations
- Predict the result of expressions with mixed operators

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 1.4a | "What does 2 + 3 * 4 equal? Print it" | `print(2 + 3 * 4)` | `14` | Not 20! Multiply happens first |
| 1.4b | "Use brackets to make 2 + 3 * 4 equal 20" | `print((2 + 3) * 4)` | `20` | Brackets force order |
| 1.4c | "Calculate 10 - 6 / 2" | `print(10 - 6 / 2)` | `7.0` | Division first: 10 - 3.0 |
| 1.4d | "Make 10 - 6 / 2 equal 2" | `print((10 - 6) / 2)` | `2.0` | Brackets change the order |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | What is `2 + 3 * 4`? | A) 20 B) 14 C) 24 D) 9 | B | * before + |
| 2 | Which operation happens FIRST in `8 - 2 * 3`? | A) 8 - 2 B) 2 * 3 C) Left to right D) Random | B | Multiplication has priority |
| 3 | How do you force addition to happen first? | A) Add spaces B) Use brackets () C) Write it first D) Use capital letters | B | Brackets override precedence |
| 4 | What is `(5 + 5) * 2`? | A) 15 B) 20 C) 5 D) 25 | B | Brackets: 10 * 2 = 20 |
| 5 | What is `12 / 4 + 2`? | A) 2 B) 5.0 C) 6 D) 1.5 | B | 3.0 + 2 = 5.0 |

---

### World 2: Variables & Memory

#### Level 2.1 - Creating Variables

**Concept:** Assignment with `=` (name = value)

**Learning Objectives:**
- Understand that `=` assigns a value to a variable name
- Create variables that store numbers and text
- Recognise that assignment doesn't produce output

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 2.1a | "Create a variable called x and set it to 10" | `x = 10` | *(no output)* | Use the equals sign to assign |
| 2.1b | "Create a variable called name and set it to your name" | `name = "Luke"` (any name) | *(no output)* | Text needs quotation marks |
| 2.1c | "Create a variable called price and set it to 5.99" | `price = 5.99` | *(no output)* | Decimals don't need quotes |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | What does `x = 5` do? | A) Checks if x equals 5 B) Creates a variable x with value 5 C) Prints 5 D) Causes an error | B | A: That would be `==`. C: Assignment doesn't print. D: Valid code |
| 2 | Which creates a variable called score with value 100? | A) `score == 100` B) `100 = score` C) `score = 100` D) `Score = 100` | C | A: Comparison not assignment. B: Backwards. D: Works but different variable name |
| 3 | After `greeting = "Hi"`, what is stored in greeting? | A) greeting B) "Hi" C) Hi D) Nothing | C | The text Hi (without quotes in memory) |

---

#### Level 2.2 - Using Variables

**Concept:** Reference stored values and print them

**Learning Objectives:**
- Print the value stored in a variable
- Understand difference between `print(x)` and `print("x")`
- Combine variable creation and printing

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 2.2a | "A variable `age = 25` exists. Print it." | `print(age)` | `25` | Use the variable name, no quotes |
| 2.2b | "A variable `message = "Hello"` exists. Print it." | `print(message)` | `Hello` | Variable names don't need quotes |
| 2.2c | "Create a variable `colour` set to "blue", then print it" | `colour = "blue"` then `print(colour)` | `blue` | Two lines of code |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | If `x = 7`, what does `print(x)` display? | A) x B) 7 C) "x" D) Error | B | A/C: That would be `print("x")`. D: Valid code |
| 2 | What's the difference between `print(name)` and `print("name")`? | A) No difference B) First prints variable value, second prints the word "name" C) Second causes an error D) First is faster | B | Key distinction between variables and strings |
| 3 | If `food = "pizza"`, what does `print("food")` display? | A) pizza B) food C) "pizza" D) Error | B | Quotes mean literal text, not the variable |

---

#### Level 2.3 - Variables in Expressions

**Concept:** Using variables in calculations (`y = x + 1`)

**Learning Objectives:**
- Use variables in arithmetic expressions
- Store calculation results in new variables
- Combine multiple variables in expressions

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 2.3a | "Given `x = 5`, create variable `y` equal to x + 3" | `y = x + 3` | *(no output)* | Use x in the expression |
| 2.3b | "Given `a = 10` and `b = 4`, print a + b" | `print(a + b)` | `14` | Variables work like numbers in maths |
| 2.3c | "Given `price = 20`, create `total` as price * 2, then print total" | `total = price * 2` then `print(total)` | `40` | Two steps: calculate, then print |
| 2.3d | "Given `width = 5` and `height = 3`, print width * height" | `print(width * height)` | `15` | Calculate area using variables |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | If `x = 4`, what is `y` after `y = x + 2`? | A) 4 B) 6 C) x + 2 D) Error | B | Variable holds the calculated result |
| 2 | If `a = 10` and `b = 3`, what does `print(a - b)` show? | A) a - b B) 7 C) 10 - 3 D) Error | B | Expression is evaluated |
| 3 | If `num = 8`, what does `print(num * num)` display? | A) 16 B) 64 C) num * num D) 88 | B | 8 * 8 = 64 |
| 4 | What does `result = 10 / 2` store in result? | A) 10 / 2 B) 5 C) 5.0 D) "5" | C | Division returns a float |

---

#### Level 2.4 - Updating Variables

**Concept:** Reassigning values, incrementing (`my_age = my_age + 1`)

**Learning Objectives:**
- Reassign new values to existing variables
- Understand the pattern `x = x + 1` (incrementing)
- Apply increment/decrement patterns to solve problems

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 2.4a | "Given `score = 10`, change score to 20, then print it" | `score = 20` then `print(score)` | `20` | Just assign a new value |
| 2.4b | "Given `count = 5`, add 1 to count, then print it" | `count = count + 1` then `print(count)` | `6` | Use count on both sides of = |
| 2.4c | "Given `lives = 3`, subtract 1 from lives, then print it" | `lives = lives - 1` then `print(lives)` | `2` | Same pattern, but subtract |
| 2.4d | "Given `total = 10`, double it (multiply by 2), then print it" | `total = total * 2` then `print(total)` | `20` | Multiply and reassign |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | If `x = 5`, what is x after `x = 10`? | A) 5 B) 10 C) 15 D) Error | B | Variables can be reassigned |
| 2 | If `n = 3`, what is n after `n = n + 1`? | A) 3 B) 4 C) n + 1 D) Error | B | Read right side first, then assign |
| 3 | What does `x = x + 1` mean? | A) Check if x equals x + 1 B) Take current x, add 1, store back in x C) Create two variables D) Error - can't use x twice | B | This is how incrementing works |
| 4 | If `health = 100`, what is health after `health = health - 25`? | A) 100 B) 25 C) 75 D) -25 | C | 100 - 25 = 75 |
| 5 | If `x = 4`, what is x after `x = x * x`? | A) 4 B) 8 C) 16 D) Error | C | 4 * 4 = 16 |

---

#### Level 2.5 - Naming Conventions

**Concept:** Valid names, snake_case, meaningful identifiers

**Learning Objectives:**
- Know the rules for valid Python variable names
- Use snake_case for multi-word variable names
- Choose descriptive, meaningful names

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 2.5a | "Create a variable for someone's age, set to 30 (use a good name)" | `age = 30` or `user_age = 30` | *(no output)* | Name should describe what it holds |
| 2.5b | "Create a variable for a player's score, set to 0" | `player_score = 0` or `score = 0` | *(no output)* | Use snake_case for multiple words |
| 2.5c | "Fix this bad name: `a = 100` - rename it to describe a price in pounds" | `price_in_pounds = 100` or `price = 100` | *(no output)* | Meaningful names help readability |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | Which is a valid variable name? | A) `1st_place` B) `first place` C) `first_place` D) `first-place` | C | A: Can't start with number. B: No spaces. D: No hyphens |
| 2 | What naming style does Python recommend? | A) camelCase B) snake_case C) PascalCase D) ALLCAPS | B | Python convention for variables |
| 3 | Which is the BEST variable name for storing a user's email? | A) `x` B) `data` C) `user_email` D) `e` | C | Clear, descriptive, uses snake_case |
| 4 | Why is `my_age` better than `a`? | A) It's longer B) It describes what the variable holds C) It runs faster D) No difference | B | Readable code is maintainable code |
| 5 | Which variable name is NOT allowed in Python? | A) `_private` B) `player2` C) `class` D) `MAX_VALUE` | C | `class` is a reserved keyword |

---

### World 3: When Things Go Wrong

#### Level 3.1 - Syntax Errors

**Concept:** Recognising and fixing structural mistakes (missing quotes, operators, parentheses)

**Learning Objectives:**
- Identify common syntax errors in Python code
- Understand that syntax errors prevent code from running
- Fix missing quotes, parentheses, and incomplete expressions

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 3.1a | "Fix this code: `print(\"Hello)` " | `print("Hello")` | `Hello` | Look for missing quotation marks |
| 3.1b | "Fix this code: `print \"Hi\"` " | `print("Hi")` | `Hi` | print needs parentheses () |
| 3.1c | "Fix this code: `x = 5 +` " | `x = 5 + 1` (or any number) | *(no output)* | Operator needs something on the right |
| 3.1d | "Fix this code: `Print(\"Test\")` " | `print("Test")` | `Test` | Python is case-sensitive |
| 3.1e | "Fix this code: `print(10 * )` " | `print(10 * 2)` (or any number) | `20` (varies) | * needs a number after it |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | What is a syntax error? | A) A mistake in spelling B) A mistake in the structure/rules of code C) A maths error D) A variable name error | B | Syntax = grammar/structure of code |
| 2 | What's wrong with `print("Hello)`? | A) Wrong function name B) Missing closing quote C) Too many brackets D) Nothing | B | Quotes must be balanced |
| 3 | Why does `Print("Hi")` fail? | A) Missing quotes B) Python is case-sensitive, should be `print` C) Missing brackets D) Hi is not defined | B | Functions are lowercase |
| 4 | What's wrong with `x = 10 +`? | A) Can't use x B) 10 is too big C) + needs a value after it D) Nothing | C | Operators need operands on both sides |

---

#### Level 3.2 - Semantic Errors

**Concept:** Understanding NameError - undefined variables

**Learning Objectives:**
- Understand what a NameError means
- Recognise that variables must be defined before use
- Understand that variable names are case-sensitive

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 3.2a | "This crashes: `print(age)`. Fix it by defining age as 25 first." | `age = 25` then `print(age)` | `25` | Define the variable before using it |
| 3.2b | "This crashes: `print(Total)` but we have `total = 50`. Fix it." | `print(total)` | `50` | Variable names are case-sensitive |
| 3.2c | "This crashes: `y = x + 5` then `print(y)`. Define x as 10 first." | `x = 10` then `y = x + 5` then `print(y)` | `15` | x must exist before using it |
| 3.2d | "Spot the typo: `mesage = \"Hi\"` then `print(message)`" | `message = "Hi"` then `print(message)` | `Hi` | Spelling must match exactly |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | What is a NameError? | A) Your name is wrong B) You used a variable that doesn't exist C) The file name is wrong D) A syntax mistake | B | NameError = undefined variable |
| 2 | Why does `print(score)` crash if score isn't defined? | A) print is broken B) Python doesn't know what score is C) You can't print variables D) Syntax error | B | Variables must be created before use |
| 3 | `colour = "red"` then `print(Colour)` - why does this fail? | A) Can't print text B) colour and Colour are different variables C) Red is not a colour D) Syntax error | B | Case sensitivity matters |
| 4 | What's the difference between syntax and semantic errors? | A) Nothing B) Syntax = structure wrong, Semantic = meaning/logic wrong C) Semantic errors are worse D) Syntax errors crash, semantic don't | B | Key distinction in error types |
| 5 | `naame = "Jo"` then `print(name)` - what's wrong? | A) Syntax error B) Typo: naame vs name are different variables C) Can't print strings D) Jo is too short | B | Spelling creates different variables |

---

#### Level 3.3 - Reading Error Messages

**Concept:** Interpreting Python's feedback to locate and fix problems

**Learning Objectives:**
- Read and understand Python error messages
- Identify the error type from the message
- Use error messages to locate and fix problems

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 3.3a | "Error says: `SyntaxError: EOL while scanning string`. Fix: `print(\"Hello)` " | `print("Hello")` | `Hello` | EOL = End Of Line. String isn't closed. |
| 3.3b | "Error says: `NameError: name 'scroe' is not defined`. Fix the typo." | `score = 100` then `print(score)` | `100` | Python tells you exactly which name failed |
| 3.3c | "Error says: `SyntaxError: invalid syntax` on `x = 5 +`. Fix it." | `x = 5 + 1` (or any complete expression) | *(no output)* | Expression is incomplete |
| 3.3d | "Error says: `TypeError: can only concatenate str`. Fix: `print(\"Age: \" + 25)`" | `print("Age: " + str(25))` or `print("Age:", 25)` | `Age: 25` | Can't add string + number directly |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | What should you look at FIRST in an error message? | A) The first line B) The middle C) The last line - it describes the error D) Ignore it | C | Last line has the error type and description |
| 2 | `SyntaxError: EOL while scanning string` means? | A) File ended B) String isn't closed properly C) End Of Loop error D) Too many lines | B | EOL = End Of Line, string quote missing |
| 3 | `NameError: name 'helo' is not defined` tells you? | A) Python doesn't like hello B) A variable called 'helo' was used but never created C) helo is a bad name D) Syntax error | B | The exact undefined name is shown |
| 4 | Why are error messages helpful? | A) They're not B) They tell you what went wrong and where C) They fix the code for you D) They make code run faster | B | Errors guide you to the problem |
| 5 | `TypeError` usually means? | A) Typing too fast B) Wrong keyboard C) You mixed incompatible types (like string + number) D) Variable not found | C | Type errors = mixing incompatible data types |

---

### World 4: Functions - Reusable Code

#### Level 4.1 - Defining a Function

**Concept:** The `def` keyword, function naming, the colon

**Learning Objectives:**
- Understand that `def` starts a function definition
- Know the syntax: `def function_name():`
- Apply snake_case naming to functions

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 4.1a | "Complete the function definition: `___ greet():` " | `def greet():` | *(no output - definition only)* | Functions start with `def` |
| 4.1b | "Define a function called `say_hi` (just the first line)" | `def say_hi():` | *(no output)* | def name(): - don't forget the colon |
| 4.1c | "What's wrong? Fix: `def my_function()` " | `def my_function():` | *(no output)* | Missing colon at the end |
| 4.1d | "Define a function called `calculate_total` (first line only)" | `def calculate_total():` | *(no output)* | Use snake_case for function names |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | Which keyword starts a function definition? | A) `function` B) `def` C) `func` D) `define` | B | Python uses `def` (short for define) |
| 2 | What's the correct syntax to define a function called `hello`? | A) `function hello():` B) `def hello()` C) `def hello():` D) `hello() def:` | C | def name(): with colon |
| 3 | Why do we need the colon `:` at the end? | A) Decoration B) It tells Python a code block follows C) It's optional D) It ends the function | B | Colon introduces an indented block |
| 4 | Which is a valid function name? | A) `2fast` B) `my-func` C) `say_hello` D) `def` | C | Same rules as variables - snake_case, no keywords |
| 5 | What does `def` stand for? | A) Default B) Define C) Defend D) Definite | B | def = define a function |

---

#### Level 4.2 - Indentation Matters

**Concept:** Code blocks and whitespace significance

**Learning Objectives:**
- Understand that indentation defines code blocks
- Use 4 spaces (or tab) for indentation
- Recognise what code is inside vs outside a function

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 4.2a | "Add a print inside this function:\n`def greet():`\n`____print(\"Hi\")`" | `def greet():`<br>`    print("Hi")` | *(no output - definition)* | Indent with 4 spaces or tab |
| 4.2b | "Fix the indentation:\n`def say_bye():`\n`print(\"Bye\")`" | `def say_bye():`<br>`    print("Bye")` | *(no output)* | Code inside function must be indented |
| 4.2c | "Write a complete function `wave` that prints \"👋\"" | `def wave():`<br>`    print("👋")` | *(no output)* | Two lines: def line + indented print |
| 4.2d | "Which line is INSIDE the function?\n`def test():`\n`    print(\"A\")`\n`print(\"B\")`" | A is inside, B is outside | *(understanding check)* | Only indented code is inside |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | Why is indentation important in Python? | A) It looks pretty B) It defines what code belongs to a function C) It's optional D) It makes code run faster | B | Indentation = code structure |
| 2 | How many spaces is standard indentation? | A) 2 B) 4 C) 8 D) 1 | B | PEP 8 recommends 4 spaces |
| 3 | What happens if you don't indent code inside a function? | A) Nothing B) It runs anyway C) IndentationError D) It runs faster | C | Python requires correct indentation |
| 4 | Which code is correct? | A) `def hi():`<br>`print("hi")` B) `def hi():`<br>`    print("hi")` C) `def hi(): print("hi")` D) Both B and C | D | B is standard, C is valid one-liner |
| 5 | In `def greet():`<br>`    print("Hello")`<br>`print("World")` - which print is inside the function? | A) Both B) Neither C) Only "Hello" D) Only "World" | C | Only indented line is inside |

---

#### Level 4.3 - Calling Functions

**Concept:** Executing defined functions with `()`

**Learning Objectives:**
- Call a function using `function_name()`
- Understand the difference between defining and calling
- Know that functions can be called multiple times

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 4.3a | "A function `greet` exists that prints \"Hello\". Call it." | `greet()` | `Hello` | Function name followed by () |
| 4.3b | "A function `say_bye` exists. Call it." | `say_bye()` | `Goodbye` | Don't forget the parentheses! |
| 4.3c | "Define `cheer` that prints \"Hooray!\", then call it" | `def cheer():`<br>`    print("Hooray!")`<br>`cheer()` | `Hooray!` | Define first, call after |
| 4.3d | "Call the function `wave` three times" | `wave()`<br>`wave()`<br>`wave()` | `👋`<br>`👋`<br>`👋` | Functions can be called multiple times |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | How do you call a function named `run`? | A) `run` B) `run()` C) `call run` D) `def run()` | B | Name + parentheses executes it |
| 2 | What's the difference between `greet` and `greet()`? | A) No difference B) `greet` is the function, `greet()` calls/runs it C) `greet()` is wrong D) `greet` runs it | B | Parentheses trigger execution |
| 3 | What happens if you write `say_hi` without `()`? | A) It runs normally B) Nothing happens / shows function object C) Error D) It runs twice | B | Without () you just reference it, not call it |
| 4 | Can you call a function multiple times? | A) No, only once B) Yes, as many times as you want C) Only twice D) Only in loops | B | Functions are reusable - that's the point! |
| 5 | What happens if you call a function before defining it? | A) It works fine B) NameError C) It defines automatically D) SyntaxError | B | Python reads top to bottom - define first |

---

#### Level 4.4 - Multiple Functions

**Concept:** Organising code into separate functions

**Learning Objectives:**
- Define multiple functions in one program
- Call functions in sequence
- Understand that functions can call other functions

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 4.4a | "Define `hello` (prints \"Hello\") and `bye` (prints \"Bye\")" | `def hello():`<br>`    print("Hello")`<br>`def bye():`<br>`    print("Bye")` | *(no output)* | Two separate function definitions |
| 4.4b | "We have `hello` and `bye`. Call hello, then bye." | `hello()`<br>`bye()` | `Hello`<br>`Bye` | Call them in order |
| 4.4c | "Define `start` (prints \"Starting...\") and `finish` (prints \"Done!\"), then call both" | `def start():`<br>`    print("Starting...")`<br>`def finish():`<br>`    print("Done!")`<br>`start()`<br>`finish()` | `Starting...`<br>`Done!` | Define both, then call both |
| 4.4d | "A function can call another! Complete:\n`def greet_twice():`\n`    ____`\n`    ____`\nMake it call `greet()` twice." | `def greet_twice():`<br>`    greet()`<br>`    greet()` | (when called) `Hello`<br>`Hello` | Functions can call other functions |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | Why use multiple functions? | A) It's required B) To organise code into reusable pieces C) It runs faster D) Python forces you | B | Organisation, reusability, readability |
| 2 | Can a function call another function? | A) No, never B) Yes C) Only special functions D) Only with import | B | Functions can call each other |
| 3 | What's the output of calling `both()` if:\n`def hi(): print("Hi")`\n`def bye(): print("Bye")`\n`def both(): hi(); bye()` | A) Nothing B) Hi C) Bye D) Hi then Bye | D | both() calls hi() then bye() |
| 4 | How should you order your code? | A) Calls first, definitions after B) Definitions first, calls after C) Doesn't matter D) Alphabetically | B | Define before you call |
| 5 | What's the benefit of putting code in functions vs just writing it directly? | A) None B) You can reuse it by calling the function multiple times C) It's slower but cleaner D) Python requires it | B | Reusability is the key benefit |

---

### World 5: User Interaction

#### Level 5.1 - Getting User Input

**Concept:** The `input()` function

**Learning Objectives:**
- Use `input()` to get data from the user
- Store user input in a variable
- Display a prompt message to the user

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 5.1a | "Ask the user for their name and store it in a variable called `name`" | `name = input("What is your name? ")` | Prompts user, stores response | input() returns what the user types |
| 5.1b | "Ask the user \"How old are you? \" and store it in `age`" | `age = input("How old are you? ")` | Prompts user | The message goes inside input() |
| 5.1c | "Ask for a favourite colour and print it back" | `colour = input("Favourite colour? ")`<br>`print(colour)` | Shows colour they entered | Get input, then print the variable |
| 5.1d | "Ask \"Enter your city: \" and store in `city`, then print a greeting" | `city = input("Enter your city: ")`<br>`print("Welcome to")`<br>`print(city)` | `Welcome to`<br>`[city]` | Two prints, or combine them |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | What does `input()` do? | A) Prints text B) Waits for user to type something C) Creates a variable D) Does maths | B | input() pauses and waits for user entry |
| 2 | What does `input("Name: ")` display? | A) Nothing B) Name: (then waits) C) The user's name D) Error | B | The string is the prompt shown to user |
| 3 | What type of data does `input()` always return? | A) Number B) String (text) C) Boolean D) Depends what user types | B | input() ALWAYS returns a string |
| 4 | In `x = input("Go: ")`, what gets stored in x? | A) "Go: " B) Whatever the user types C) Nothing D) The word input | B | User's response is stored |
| 5 | Why put a space at the end of `input("Name: ")`? | A) Required B) So cursor isn't right next to the colon C) It runs faster D) No reason | B | Readability - gives space before user types |

---

#### Level 5.2 - Type Conversion

**Concept:** Converting strings to numbers (`float()`, `int()`)

**Learning Objectives:**
- Understand that `input()` always returns a string
- Use `int()` to convert to whole numbers
- Use `float()` to convert to decimals

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 5.2a | "Convert the string \"42\" to an integer" | `int("42")` | `42` | int() converts to whole number |
| 5.2b | "Convert the string \"3.14\" to a decimal" | `float("3.14")` | `3.14` | float() converts to decimal |
| 5.2c | "Ask for a number and store it as an integer in `num`" | `num = int(input("Enter a number: "))` | Prompts, stores as int | Wrap input() with int() |
| 5.2d | "Ask for a price and store as a decimal in `price`" | `price = float(input("Enter price: "))` | Prompts, stores as float | Wrap input() with float() |
| 5.2e | "Fix this: `age = input(\"Age: \")` then `print(age + 1)` crashes" | `age = int(input("Age: "))`<br>`print(age + 1)` | User's age + 1 | Need to convert input to int first |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | Why does `"5" + 1` cause an error? | A) 5 is too small B) Can't add string to number C) Missing brackets D) 1 should be "1" | B | Different types can't be added |
| 2 | What does `int("7")` return? | A) "7" B) 7 C) Error D) int7 | B | Converts string to integer |
| 3 | What does `float("2.5")` return? | A) "2.5" B) 2 C) 2.5 D) Error | C | Converts string to decimal |
| 4 | What does `int(input("Num: "))` do? | A) Asks for input and converts to integer B) Prints a number C) Causes error D) Nothing | A | Gets input, converts to int |
| 5 | What happens with `int("hello")`? | A) Returns 0 B) Returns "hello" C) ValueError - can't convert D) Returns hello | C | Only numeric strings can convert |
| 6 | `int(3.9)` returns? | A) 3.9 B) 4 C) 3 D) Error | C | int() truncates (doesn't round) |

---

#### Level 5.3 - Input → Process → Output

**Concept:** Complete flow: get data, calculate, display result

**Learning Objectives:**
- Combine input, processing, and output in a program
- Perform calculations with user-provided values
- Build complete interactive programs

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 5.3a | "Ask for a number, double it, print the result" | `num = int(input("Number: "))`<br>`result = num * 2`<br>`print(result)` | Double the entered number | Input → Calculate → Output |
| 5.3b | "Ask for width and height, print the area (width × height)" | `width = int(input("Width: "))`<br>`height = int(input("Height: "))`<br>`print(width * height)` | The area | Two inputs, one calculation |
| 5.3c | "Ask for a price in pounds, convert to dollars (×1.25), print it" | `pounds = float(input("Price in £: "))`<br>`dollars = pounds * 1.25`<br>`print(dollars)` | Price in dollars | Use float for money |
| 5.3d | "Ask for 3 numbers, print their sum" | `a = int(input("First: "))`<br>`b = int(input("Second: "))`<br>`c = int(input("Third: "))`<br>`print(a + b + c)` | Sum of three numbers | Three inputs, add them |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | What's the typical order in a program? | A) Output → Process → Input B) Input → Process → Output C) Process → Input → Output D) Random | B | Get data, work with it, show results |
| 2 | To calculate with user input, you must first: | A) Print it B) Convert it to a number C) Delete it D) Nothing | B | input() returns strings, need numbers for maths |
| 3 | Why use multiple input() calls? | A) Required B) To get multiple values from the user C) Runs faster D) No reason | B | Each input() gets one value |
| 4 | What does this print if user enters 5?\n`x = int(input())`\n`print(x * x)` | A) 5 B) 10 C) 25 D) x * x | C | 5 × 5 = 25 |
| 5 | What does this output if user enters 10 and 3?\n`a = int(input())`\n`b = int(input())`\n`print(a - b)` | A) 10 B) 3 C) 7 D) 13 | C | 10 - 3 = 7 |

---

#### Level 5.4 - Adding Comments

**Concept:** Documenting code with `#`

**Learning Objectives:**
- Use `#` to write comments
- Understand that comments are ignored by Python
- Write helpful comments that explain code

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 5.4a | "Add a comment above this line explaining what it does:\n`x = 5`" | `# Store the value 5 in x`<br>`x = 5` | *(no output)* | Comments start with # |
| 5.4b | "Write a comment that says \"This is my first program\"" | `# This is my first program` | *(no output)* | Just # followed by text |
| 5.4c | "Add a comment to explain this code:\n`total = price * quantity`" | `# Calculate the total cost`<br>`total = price * quantity` | *(no output)* | Explain what, not how |
| 5.4d | "Fix this: the comment is breaking the code:\n`print(\"Hi\") This says hi`" | `print("Hi")  # This says hi` | `Hi` | Comments need # at the start |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | What does `#` do in Python? | A) Multiplication B) Starts a comment - Python ignores the rest of the line C) Hashtag for social media D) Error | B | # begins a comment |
| 2 | What happens when Python sees `# hello world`? | A) Prints hello world B) Error C) Nothing - it's ignored D) Creates variable | C | Comments are ignored |
| 3 | Why write comments? | A) Make code run faster B) Explain code to yourself and others C) Required by Python D) Look professional | B | Comments explain code |
| 4 | Which is a valid comment? | A) `// this is a comment` B) `/* comment */` C) `# this is a comment` D) `-- comment` | C | Python uses # for comments |
| 5 | Where can you put a comment? | A) Only at the start of a line B) Only at the end of a line C) On its own line or after code on the same line D) Only in functions | C | Both `# comment` and `code  # comment` work |
| 6 | What's wrong with this?\n`# Calculate total`\n`print(total)` | A) Nothing - it's correct B) Comment is too short C) Missing = D) Comment should be after code | A | This is valid code |

---

### World 6: Repetition - Loops

#### Level 6.1 - The Range Function

**Concept:** Generating sequences of numbers

**Learning Objectives:**
- Understand that `range()` generates a sequence of numbers
- Know that `range(n)` produces 0 to n-1
- Use `range(start, stop)` to specify a starting point

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 6.1a | "Print range(5) to see what it produces" | `print(list(range(5)))` | `[0, 1, 2, 3, 4]` | Wrap in list() to see the values |
| 6.1b | "Create a range from 0 to 3 (not including 3)" | `range(3)` or `print(list(range(3)))` | `[0, 1, 2]` | range(n) goes from 0 to n-1 |
| 6.1c | "Create a range from 1 to 5 (including 1, not including 5)" | `range(1, 5)` or `print(list(range(1, 5)))` | `[1, 2, 3, 4]` | range(start, stop) |
| 6.1d | "Create a range from 0 to 10 (not including 10)" | `range(10)` or `print(list(range(10)))` | `[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]` | range(10) gives 10 numbers |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | What does `range(5)` produce? | A) 1, 2, 3, 4, 5 B) 0, 1, 2, 3, 4 C) 0, 1, 2, 3, 4, 5 D) 5 | B | range(n) starts at 0, stops before n |
| 2 | How many numbers does `range(4)` generate? | A) 3 B) 4 C) 5 D) 0 | B | range(4) = 0, 1, 2, 3 (four numbers) |
| 3 | What does `range(2, 6)` produce? | A) 2, 3, 4, 5 B) 2, 3, 4, 5, 6 C) 0, 1, 2, 3, 4, 5 D) 6 | A | Starts at 2, stops before 6 |
| 4 | What's the LAST number in `range(10)`? | A) 10 B) 9 C) 11 D) 0 | B | range(10) stops before 10 |
| 5 | What's the FIRST number in `range(5)`? | A) 1 B) 5 C) 0 D) -1 | C | range starts at 0 by default |

---

#### Level 6.2 - For Loop Basics

**Concept:** Iterating through a range, the loop variable

**Learning Objectives:**
- Write a basic for loop with `for i in range():`
- Understand that the loop body must be indented
- Use the loop variable to access the current value

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 6.2a | "Write a loop that prints 0, 1, 2" | `for i in range(3):`<br>`    print(i)` | `0`<br>`1`<br>`2` | for variable in range(): |
| 6.2b | "Write a loop that prints \"Hello\" 3 times" | `for i in range(3):`<br>`    print("Hello")` | `Hello`<br>`Hello`<br>`Hello` | range(3) repeats 3 times |
| 6.2c | "Write a loop that prints numbers 0 to 4" | `for i in range(5):`<br>`    print(i)` | `0`<br>`1`<br>`2`<br>`3`<br>`4` | range(5) gives 0, 1, 2, 3, 4 |
| 6.2d | "Write a loop that prints \"Python\" 5 times" | `for i in range(5):`<br>`    print("Python")` | `Python` ×5 | The loop variable i isn't always needed |
| 6.2e | "Fix this broken loop:\n`for i in range(3)`\n`print(i)`" | `for i in range(3):`<br>`    print(i)` | `0`<br>`1`<br>`2` | Missing colon and indentation |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | What does `for i in range(3):` mean? | A) Create variable i = 3 B) Repeat 3 times, i takes values 0, 1, 2 C) Count to 3 D) Error | B | Loop runs for each value in range |
| 2 | How many times does this print "Hi"?\n`for i in range(4):`\n`    print("Hi")` | A) 3 B) 4 C) 5 D) 0 | B | range(4) = 4 iterations |
| 3 | What does `i` represent in a for loop? | A) Nothing B) The current value from the range C) Always equals 1 D) The total count | B | i takes each value in sequence |
| 4 | What's wrong with this?\n`for i in range(3)`\n`    print(i)` | A) Nothing B) Missing colon after ) C) Wrong variable name D) range is wrong | B | for statement needs : at the end |
| 5 | What's the output?\n`for x in range(2):`\n`    print("Go")` | A) Go B) Go Go C) Go (twice on separate lines) D) Error | C | Prints "Go" twice |
| 6 | Can you use any variable name instead of `i`? | A) No, must be i B) Yes, any valid name works C) Only single letters D) Only x or i | B | for num in range(5): works fine |

---

#### Level 6.3 - Customising Ranges

**Concept:** `range(start, stop)` for flexible counting

**Learning Objectives:**
- Use `range(start, stop)` to begin counting from a specific number
- Remember that stop is exclusive (not included)
- Combine loop variables with other values in print

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 6.3a | "Write a loop that prints 1, 2, 3, 4, 5" | `for i in range(1, 6):`<br>`    print(i)` | `1`<br>`2`<br>`3`<br>`4`<br>`5` | Start at 1, stop before 6 |
| 6.3b | "Write a loop that prints 10, 11, 12, 13" | `for i in range(10, 14):`<br>`    print(i)` | `10`<br>`11`<br>`12`<br>`13` | Start at 10, stop before 14 |
| 6.3c | "Write a loop that counts from 5 to 10 (including 10)" | `for i in range(5, 11):`<br>`    print(i)` | `5`<br>`6`<br>`7`<br>`8`<br>`9`<br>`10` | To include 10, stop must be 11 |
| 6.3d | "Print the numbers 1 to 3 with the word \"Step\" before each" | `for i in range(1, 4):`<br>`    print("Step", i)` | `Step 1`<br>`Step 2`<br>`Step 3` | print() can take multiple values |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | What does `range(1, 5)` produce? | A) 1, 2, 3, 4, 5 B) 1, 2, 3, 4 C) 0, 1, 2, 3, 4 D) 5, 4, 3, 2, 1 | B | Start at 1, stop before 5 |
| 2 | To count from 1 to 10 (including 10), use: | A) range(1, 10) B) range(1, 11) C) range(0, 10) D) range(10) | B | Stop value is exclusive, so use 11 |
| 3 | What does `range(3, 3)` produce? | A) Just 3 B) 3, 3, 3 C) Nothing (empty) D) Error | C | Start equals stop = no values |
| 4 | What's the output?\n`for i in range(2, 5):`\n`    print(i * 2)` | A) 2, 4, 6 B) 4, 6, 8 C) 2, 3, 4 D) 4, 5, 6 | B | i is 2, 3, 4 → doubled = 4, 6, 8 |
| 5 | To print 100, 101, 102, you'd use: | A) range(100, 102) B) range(100, 103) C) range(3) D) range(100, 3) | B | Start at 100, stop before 103 |

---

#### Level 6.4 - Loops with User Input

**Concept:** Dynamic loop bounds based on input

**Learning Objectives:**
- Use a variable from `input()` in `range()`
- Create programs where user controls repetition
- Combine loops with the input → process → output pattern

##### IDE Challenges

| Challenge | Prompt to User | Expected Input | Expected Output | Hints |
|-----------|----------------|----------------|-----------------|-------|
| 6.4a | "Ask for a number n, then print \"Hello\" n times" | `n = int(input("How many? "))`<br>`for i in range(n):`<br>`    print("Hello")` | `Hello` × n times | Use the input variable in range() |
| 6.4b | "Ask for a number and count from 1 to that number" | `n = int(input("Count to: "))`<br>`for i in range(1, n + 1):`<br>`    print(i)` | 1 to n | Remember: range stops before the end |
| 6.4c | "Ask for a number and print its times table (1× to 5×)" | `num = int(input("Number: "))`<br>`for i in range(1, 6):`<br>`    print(num * i)` | num×1 to num×5 | Multiply num by loop variable |
| 6.4d | "Ask for a number and print \"Hooray!\" that many times, numbered" | `n = int(input("How many? "))`<br>`for i in range(1, n + 1):`<br>`    print(i, "Hooray!")` | `1 Hooray!`<br>`2 Hooray!`<br>etc. | Start range at 1 for nice numbering |

##### Multiple Choice

| Q# | Question | Options | Correct | Why Wrong |
|----|----------|---------|---------|-----------|
| 1 | What does `range(n)` do if n = 3? | A) Error B) Same as range(3) C) Prints n D) Creates variable | B | n is replaced with its value |
| 2 | If user enters 4:\n`x = int(input())`\n`for i in range(x):`\n`    print("!")` | A) Prints "!" once B) Prints "!" 4 times C) Prints 4 D) Error | B | range(4) = 4 iterations |
| 3 | To count from 1 to n (user input), use: | A) range(n) B) range(1, n) C) range(1, n + 1) D) range(0, n) | C | Must add 1 to include n |
| 4 | If user enters 3:\n`n = int(input())`\n`for i in range(1, n + 1):`\n`    print(i * i)` | A) 1, 2, 3 B) 1, 4, 9 C) 3, 6, 9 D) 0, 1, 4 | B | 1², 2², 3² = 1, 4, 9 |
| 5 | Why use `n + 1` in `range(1, n + 1)`? | A) Python bug B) To include n in the output C) It runs faster D) No reason | B | range excludes the stop value |
| 6 | What's powerful about loops with input? | A) Nothing special B) User controls how many times code runs C) It's required D) Looks fancy | B | Dynamic, flexible programs |

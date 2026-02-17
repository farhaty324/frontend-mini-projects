Faulty Calculator
A fun and interactive web-based calculator that performs basic arithmetic operations but intentionally produces incorrect results for selected expressions. This project demonstrates JavaScript function logic, DOM manipulation, conditional logic, and error handling while adding a creative twist to traditional calculator functionality.

Project Overview
The Faulty Calculator is a front-end web application that simulates a basic calculator but intentionally returns incorrect results for specific calculations. The project highlights how JavaScript logic can be manipulated to control outputs dynamically.
This project is designed to strengthen understanding of JavaScript functions, event handling, conditional statements, and expression evaluation.

Project Purpose
This project was developed to:
•	Demonstrate JavaScript function usage
•	Implement DOM manipulation techniques
•	Practice event-driven programming
•	Show how conditional logic can override program outputs
•	Understand expression evaluation using JavaScript
•	Build an interactive and creative UI-based application

Tech Stack
•	HTML5 → Application structure
•	CSS3 → UI styling and layout design
•	JavaScript (Vanilla JS) → Calculator logic and functionality

Features
•	Performs basic arithmetic operations
•	Displays user input dynamically
•	Implements intentionally faulty results for selected calculations
•	Uses JavaScript objects to store custom faulty outputs
•	Handles invalid expressions using error handling
•	Interactive button-based calculator interface
•	Clean and responsive UI design
•	Demonstrates expression evaluation using `eval()`
•	Shows string manipulation using Regular Expressions

Folder Structure
faultycalculator/
├── index.html      → Calculator interface
├── style.css       → UI styling and layout
├── script.js       → Calculator logic and faulty result handling

How It Works
Step 1: User Input Handling
Numbers and operators are added using button clicks.
Input is stored inside a variable and displayed dynamically.
Step 2: Faulty Logic Implementation
The calculator intentionally produces incorrect outputs for certain expressions using a predefined object:
const faultyResults = {
  '7*9': '77',
  '12+23': '34',
  '5+5': '11'
};
Step 3: Expression Processing
Spaces are removed using Regular Expressions.
If the expression exists in faulty results → incorrect output is shown.
Otherwise → correct calculation is performed.
Step 4: Error Handling
Invalid expressions are handled using `try-catch`.
Displays Error if calculation fails.

Installation & Usage
Step 1
Clone the repository from GitHub
Step 2
Open the project folder.
Step 3
Run the project by opening index.html in your browser.

Screenshots
Calculator UI layout
![Calculator UI](screenshots/ui.png)
Normal calculation example
![Normal calculation](screenshots/normalcalculation.png)
Faulty calculation example
![Faulty calculation](screenshots/faultcalculation.png)
Error handling example
![Error handling](screenshots/errorhandling.png)

Key JavaScript Concepts Used
•	Functions
•	Event Handling
•	Conditional Logic
•	DOM Manipulation
•	Regular Expressions
•	Error Handling (`try-catch`)
•	Expression Evaluation using `eval()`

UI & Design Highlights
•	Grid-based button layout
•	Interactive hover effects
•	Clean and minimal calculator design
•	User-friendly input display
•	Centered card interface

Learning Outcomes
Through this project, I learned:
•	How calculator logic works internally
•	Implementing dynamic input handling
•	Controlling program output using conditional logic
•	Handling runtime errors in JavaScript
•	Designing interactive front-end applications
•	Understanding risks and behavior of `eval()` function

Educational Note
This project is created for learning and demonstration purposes only. The faulty logic is intentionally added to demonstrate JavaScript control flow and conditional overrides.

Future Improvements
•	Add keyboard input support
•	Add scientific calculator features
•	Improve UI animations
•	Replace `eval()` with safer calculation logic
•	Add history tracking feature
•	Deploy project online


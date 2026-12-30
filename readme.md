# 🍷 Glass Breaking Counter

A small HTML, CSS, and JavaScript practice project that breaks 30 glasses as soon as you open the page. The countdown from 30 to 0 is generated in JavaScript (not hardcoded in HTML) using only three basics: variables, a `while` loop, and `if` statements. Built by myself—no AI-generated code, just occasional syntax checks.

## 📦 Technologies
- `HTML`
- `CSS`
- `JavaScript`

## 🚀 Features
What the page does right now:

- **JS-Driven Countdown**: Uses a `while` loop and `if` statements in JavaScript to count from 30 down to 0 and print each broken-glass line into the DOM.
- **Card Styling**: Displays each line as a clean card using CSS.
- **Beginner-Friendly Code**: Shows how three core JavaScript basics work together without extra libraries.

## 📍 The Process
I started with pseudocode in the README, then built and tested the countdown in `console.log`. Once that worked, I connected it to `index.html` using `innerHTML` and opened it in Chrome to test.

The trickiest part was combining the `while` loop and `if` statements cleanly, and discovering that `setTimeout` won't pause a `while` loop—I'll need functions for that in v2. I'm proudest of writing the code myself.

Documenting this keeps track of what clicked and what to build next.

## 📚 What I Learned
Key takeaways from this build:

### 🔁 `while` loop & timing:
- **Loop speed**: A `while` loop runs faster than `setTimeout`, so delays need functions instead.

### 🔀 `if` statements:
- **Equality checks**: You need `==` to compare values in a condition, not `=`.

### 📦 Variables:
- **State tracking**: Used `glassNum` with `-=` to count down remaining glasses.

### 📈 Overall Growth:
Combining these three basics in a real page made them stick much better than just reading about them.

## 💭 How can it be improved?
- Add a 3-second delay between each break using functions
- Add a glass-break sound effect
- Add a start button to trigger the countdown

## 🚦 Running the Project
Follow these steps to run it locally:

1. Clone the repository.
2. No install or start commands needed.
3. Open `index.html` in your browser.

## 🍿 Video


https://github.com/user-attachments/assets/6a145194-e76e-43b1-a340-803179678163




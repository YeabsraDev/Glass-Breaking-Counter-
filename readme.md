 


# 🍷 Glass Breaking Counter

I built this small HTML, CSS, and JavaScript project to practice JavaScript syntax and turn what I was learning into a real page. Making it mobile-friendly was not the goal here, and the glass count is hardcoded to 30, so everything prints out as soon as you open the browser. I wrote the logic myself using only variables, a `while` loop, and `if` statements, only checking Google or AI when I forgot a syntax detail.

## 📦 Technologies
- `HTML`
- `CSS`
- `JavaScript`

## 🚀 Features
Here is what the page does right now:

- **Automatic Glass Countdown**: Loops from 30 down to 0 and appends a broken-glass line for each step until it shows the final no-glass message.
- **Card Styling**: Renders each message as a styled card in the browser using CSS.
- **Readable Code Example**: Keeps the JavaScript simple enough for beginners to see how variables, a `while` loop, and `if` statements work together.

## 📍 The Process
I started by writing pseudocode in the README, mixing plain words and code ideas before touching the script. From there, I wrote the JavaScript logic and tested the countdown in `console.log` first so I could see the numbers working.

Once the console output worked, I connected the loop to `index.html` using `innerHTML` so the messages showed up on the page. Combining the `while` loop and `if` statements without breaking the logic took a bit of trial and error, and I also tried adding a 3-second pause between breaks, only to hit the loop vs. `setTimeout` wall and realize a function-based approach will be needed for v2.

Testing was straightforward: I opened `index.html` directly in Chrome on my PC and checked the output. I'm most proud that I actually coded this from what I learned instead of letting AI write the app for me.

Writing down what I built makes it easier to spot what I actually understood and what I need to tackle next.

## 📚 What I Learned
A few concrete things stuck from this build:

### 🔁 `while` loop & timing:
- **Loop speed**: A `while` loop runs faster than a `setTimeout` inside it, so it doesn't pause for 3 seconds per glass the way I expected.
- **Next version plan**: Trying to force a delay inside the loop showed me why I'll need functions instead when I rebuild v2.

### 🔀 `if` statements:
- **Equality checks**: Checking for zero requires `==` inside the condition rather than a single assignment.
- **Combining logic**: Pairing `if` branches with a `while` loop was a medium challenge that helped the control flow click.

### 📦 Variables:
- **Basic state**: Naming and updating `glassNum` with `-=` tracked how many glasses remained in the run.

### 📈 Overall Growth:
Using variables, a `while` loop, and `if` statements together in a real browser page made those three basics feel much more solid than reading about them.

## 💭 How can it be improved?
- Add a 3-second timer between each broken glass (likely in a v2 rebuild using functions)
- Add a glass-break sound effect after each 3-second step
- Add a start button so glasses don't break until the user clicks it

## 🚦 Running the Project
Follow these steps to run it locally:

1. Clone the repository to your local machine.
2. No install command is needed for this static project.
3. No start command is needed.
4. Open `index.html` in your browser (for example, via file path or a local server) to view the app.

## 🍿 Video



https://github.com/user-attachments/assets/6a145194-e76e-43b1-a340-803179678163




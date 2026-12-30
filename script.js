var glassNum = 30;
var glassOutput = document.getElementById("glassShow-el");

function breakOneGlass() {
    if (glassNum <= 0) return;

    glassNum -= 1;
    glassOutput.insertAdjacentHTML(
        "beforeend",
        `<p>1 glass broken, 🍷${glassNum}🍷 left</p>`
    );

    if (glassNum === 0) {
        glassOutput.insertAdjacentHTML("beforeend", "<p>There is no glass left.</p>");
    } else {
        window.setTimeout(breakOneGlass, 3000);
    }
}

window.setTimeout(breakOneGlass, 3000);
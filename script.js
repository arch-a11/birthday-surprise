
// OPENING SCREEN
const openButton = document.getElementById("openButton");
const openingScreen = document.getElementById("openingScreen");
const birthdayScreen = document.getElementById("birthdayScreen");

// LOVE LETTER
const continueButton = document.getElementById("continueButton");
const letterScreen = document.getElementById("letterScreen");
const openLetter = document.getElementById("openLetter");
const letterPaper = document.getElementById("letterPaper");
const envelope = document.getElementById("envelope");


// STEP 1: OPEN THE SURPRISE
openButton.addEventListener("click", () => {

    openingScreen.classList.add("fade-out");

    setTimeout(() => {
        openingScreen.style.display = "none";
        birthdayScreen.classList.add("active");
    }, 1200);

});


// STEP 2: GO TO THE LOVE LETTER
continueButton.addEventListener("click", () => {

    birthdayScreen.classList.remove("active");

    setTimeout(() => {
        letterScreen.classList.add("active");
    }, 700);

});



 // STEP 3 — CINEMATIC LETTER OPENING

openLetter.addEventListener("click", () => {

    openLetter.disabled = true;

    envelope.classList.add("opening");

    // Reveal the letter as the envelope opens
    setTimeout(() => {
        letterPaper.classList.add("show");
    }, 650);

    // Remove the envelope after its animation
    setTimeout(() => {
        envelope.style.display = "none";
    }, 1700);

});


// STEP 4: OPEN OUR LITTLE STORY

const memoriesScreen = document.getElementById("memoriesScreen");
const finalButton = document.getElementById("finalButton");

// Add a button inside the letter to continue
const memoriesButton = document.createElement("button");

memoriesButton.textContent = "Discover our little story ♡";
memoriesButton.id = "memoriesButton";

letterPaper.appendChild(memoriesButton);

memoriesButton.addEventListener("click", () => {

    letterScreen.classList.remove("active");

    setTimeout(() => {
        memoriesScreen.classList.add("active");
    }, 700);

});

// STEP 5: FINAL SURPRISE

finalButton.addEventListener("click", () => {

    memoriesScreen.classList.remove("active");

    setTimeout(() => {
        document.getElementById("finalScreen").classList.add("active");
    }, 700);

});

// FLOATING ROMANTIC DECORATIONS

function createDecoration() {
    const decoration = document.createElement("div");

    const symbols = ["♡", "♥", "🌹", "✧", "❀"];
    decoration.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    decoration.classList.add("floating-decoration");

    decoration.style.left = Math.random() * 100 + "vw";
    decoration.style.fontSize = (14 + Math.random() * 22) + "px";
    decoration.style.animationDuration = (7 + Math.random() * 8) + "s";

    document.body.appendChild(decoration);

    setTimeout(() => {
        decoration.remove();
    }, 15000);
}

setInterval(createDecoration, 650);



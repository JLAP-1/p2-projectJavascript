document.addEventListener("DOMContentLoaded", function () {

    const article = document.querySelector(".article-content");
    const readingTime = document.getElementById("reading-time");

    if (article && readingTime) {

        const text = article.innerText;

        const words = text.trim().split(/\s+/).length;    
        const wordsPerMinute = 200;

        const readingTimeMinutes = Math.ceil(words / wordsPerMinute);

        readingTime.innerHTML = readingTimeMinutes + " min lezen";
    }

});

function acceptCookies() {
    document.getElementById("cookie-text").innerHTML =
        "Bedankt! Je hebt onze cookies geaccepteerd.";
    document.getElementById("cookie-banner").style.display = "none";
}

function refuseCookies() {
    document.getElementById("cookie-text").innerHTML =
        "omni-man, are u sure?";

    document.getElementById("refuse-button").style.display = "none";
    document.getElementById("refuse-again-button").style.display = "inline-block";
}
function refuseAgain() {
    document.getElementById("cookie-text").innerHTML =
        "Geen probleem!";

    document.getElementById("refuse-again-button").style.display = "none";
    document.getElementById("accept-button").innerHTML = "Sluiten";
    document.getElementById("accept-button").onclick = closeBanner;
}
function closeBanner() {
    document.getElementById("cookie-banner").style.display = "none";
}


let currentYear = new Date().getFullYear();

let myName = "Joshua Paulina";

let linesPerDay = 15;
let workDays = 5;
let totalDays = workDays * linesPerDay;

console.log(totalDays);
let footerText = document.getElementById("footer-text");

let greeting2 = "Hoi " + myName + "!";

footerText.innerHTML =
    "© " + currentYear +
    " | " + myName +
    " | " + "Totaal " + totalDays + " dagen";

let hour = new Date().getHours();
let day = new Date().getDay();

let greeting = document.getElementById("greeting");

if (hour < 6) {
    greeting.innerHTML = "🌙 Nog wakker? Tijd om lekker te slapen!";
    greeting.style.backgroundColor = "#263653";
    greeting.style.color = "white";

} else if (hour < 12) {
    greeting.innerHTML = "🌞 Goedemorgen! Maak er een mooie dag van!";
    greeting.style.backgroundColor = "#ffe6a3";
    greeting.style.color = "#684900";

} else if (hour < 18) {
    greeting.innerHTML = "😎 Goedemiddag! Tijd voor een pauze?";
    greeting.style.backgroundColor = "#bce8ff";
    greeting.style.color = "#174b70";

} else {
    greeting.innerHTML = "🌆 Goedenavond! Tijd om te ontspannen.";
    greeting.style.backgroundColor = "#d9c9f5";
    greeting.style.color = "#39245f";
}

let isDark = false;
let clickCount = 0;

function lightMode() {
    document.body.classList.remove("dark-mode");
    document.body.classList.remove("disco-mode");

    document.getElementById("main-title").innerHTML =
        "Goedemorgen! Welkom op mijn portfolio.";
}
function darkMode() {
    document.body.classList.remove("disco-mode");
    document.body.classList.add("dark-mode");

    document.getElementById("main-title").innerHTML =
        "Welkom in gamer mode.";
}

function discoMode() {
    document.body.classList.remove("dark-mode");
    document.body.classList.add("disco-mode");

    document.getElementById("main-title").innerHTML =
        "Disco mode geactiveerd!";
}

function toggleTheme() {
    clickCount = clickCount + 1;

    if (clickCount >= 20) {
        discoMode();

        document.getElementById("theme-message").innerHTML =
            "Oke, je zit vast als NPC. Disco mode geactiveerd!";

    } else if (isDark === false) {

        darkMode();
        isDark = true;

        document.getElementById("theme-button").innerHTML = "Light";

        if (clickCount >= 10) {
            document.getElementById("theme-message").innerHTML =
                "Bro, kies gewoon.";
        }

    } else {
        lightMode();
        isDark = false;
        document.getElementById("theme-button").innerHTML = "Dark";

        if (clickCount >= 10) {
            document.getElementById("theme-message").innerHTML =
                "Bro, kies gewoon.";
        }
        }
 }

lightMode();
document.getElementById("theme-button").innerHTML = "Dark";

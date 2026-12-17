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

let mainTitle = document.getElementById("main-title")

function lightMode() {
document.body.style.backgroundColor = "#eaf6ff"
document.body.style.color = "black"
mainTitle.innerHTML = "welkom bij mijn soul society."
}


function darkMode() {
document.body.style.backgroundColor = "black"
document.body.style.color = "white"
mainTitle.innerHTML = "welkom bij mijn soul socksietiti."
}

let isDark = false;
let clickCount = 0;

let themeButton = document.getElementById("theme-button");

function toggleTheme() {
    if (isDark === false) {
        darkMode()
        isDark = true
        themeButton.innerHTML = "Light"
    } else {
        lightMode()
        isDark = false 
        themeButton.innerHTML = "Dark"
    }


clickCount = clickCount + 1;
let themeMessage = document.getElementById("theme-message");

if (clickCount >= 20) {
    document.body.style.background = "linear-gradient(90deg, #e53030, #14d7e8, #20e237)";
document.body.style.color = "#f7be04"; 
themeMessage.innerHTML = "time for 67"
} else if (clickCount >= 10) {
    themeMessage.innerHTML = "niet mij boos maken."
}
}

const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu");

let menuOpen = false;

if (menuButton && menu) {
    menuButton.addEventListener("click", toggleMenu);

    menu.addEventListener("click", function (event) {
        if (menuOpen && event.target.closest("a")) {
            toggleMenu();
        }
    });
}

function toggleMenu() {

    if (menuOpen === false) {

        menu.classList.add("open");
        menuButton.innerHTML = "✕";
        menuOpen = true;

    } else {
        menu.classList.remove("open");
        menuButton.innerHTML = "☰";
        menuOpen = false;
    }
}

let birthYear = 2009;
let age = new Date().getFullYear() - birthYear;

let days = age * 365;
let games = (age - 10) * 365 * 2;
let sport = (age - 15) * 52 * 2;
let sleep = days * 8;

function setupCard(name, number, unit) {
    let card = document.getElementById("card-" + name);
    let answer = document.getElementById("answer-" + name);

    if (!card || !answer) return;

    answer.innerHTML = number.toLocaleString("nl-NL") + " " + unit;

    card.addEventListener("click", function () {
        card.classList.add("open");
        answer.style.display = "block";
    });
}

setupCard("days", days, "dagen");
setupCard("games", games, "uur");
setupCard("sport", sport, "trainingen");
setupCard("sleep", sleep, "uur");

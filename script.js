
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

let greeting = "Hoi " + myName + "!";

footerText.innerHTML =
    "© " + currentYear +
    " | " + myName +
    " | " + "Totaal " + totalDays + " dagen";


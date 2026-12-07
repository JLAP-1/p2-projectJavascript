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

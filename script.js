
const introScreen = document.getElementById("introScreen");
const greeting = document.getElementById("greeting");

const greetings = [
    "Hello",
    "Bonjour",
    "Hola",
    "Ciao",
    "こんにちは",
    "مرحبا",
    "سلام",
    "Yeganeh"
];

const greetingDuration = 450;
let index = 0;

function showGreeting() {

    greeting.textContent = greetings[index];
    index++;

    if (index < greetings.length) {

        setTimeout(() => {

            greeting.classList.add("hide");

            setTimeout(() => {
                greeting.classList.remove("hide");
                showGreeting();
            }, 250);

        }, greetingDuration);

    } else {

        setTimeout(() => {
            introScreen.classList.add("slide-up");

            setTimeout(() => {
                introScreen.remove();
            }, 1200);

        }, 900);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    showGreeting();
});
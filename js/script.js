"use strict";

//TODO  Joke Generator Project Challenge

//!  Code

const httpErrorMessage = {
    message1: "Our server just tripped over a cable. Give it a second and try again!",
    message2: "The server had a brain freeze. Please try again.",
    message3: "Well, that didn't go as planned. Our server needs a do-over!",
    message4: "Abort mission! The server panicked. Hit retry to calm it down.",

};

const networkErrorMessage = {
    message1: "Your internet seems to be on a coffee break. Check your Wi-Fi and retry!",
    message2: "Carrier pigeons couldn't reach the server. Check your internet!",
    message3: "Hello? Is anyone there? Looks like your Wi-Fi wandered off.",
    message4: "Lost in cyberspace! Reconnect your internet and try again.",
};

const display = document.getElementById("display");
const button = document.getElementById("button");


button.addEventListener("click", () => {
    button.disabled = true;

    const xhttp = new XMLHttpRequest();
    xhttp.open(
        'GET', 
        'https://v2.jokeapi.dev/joke/Any?type=single', 
        true,
    );

    xhttp.onload = () => {
        if (xhttp.status >= 200 && xhttp.status < 300) {
            const jokeData = JSON.parse(xhttp.responseText);
            const jokeText = jokeData.joke;
            display.textContent = jokeText;
        } else {
            const httpMessages = Object.values(httpErrorMessage);
            const indexHTTP = Math.floor(Math.random() * httpMessages.length);
            const errorText = httpMessages[indexHTTP];
            display.textContent = errorText;
        } 
        
    }

    xhttp.onerror = () => {
        const networkMessage = Object.values(networkErrorMessage);
        const indexNetwork = Math.floor(Math.random() * networkMessage.length);
        const randomError = networkMessage[indexNetwork];
        display.textContent = randomError;
    }

    xhttp.onloadend = () => {
        button.disabled = false;
    };

    xhttp.send();
})


// FOOTER

(function() {
    const yearElement = document.getElementById("year");
    if (!yearElement) return;
    yearElement.textContent = new Date().getFullYear();
})();






































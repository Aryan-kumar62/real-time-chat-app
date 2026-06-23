const socket = io();

// Username
let username = prompt("Enter your name");

if (!username || username.trim() === "") {
    username = "Guest";
}

// Send Message Function
function sendMessage() {

    let input = document.getElementById("message");

    if (input.value.trim() !== "") {

        let now = new Date();

        let time = now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

        let msg = `[${time}] ${username}: ${input.value}`;

        socket.send(msg);

        input.value = "";

        input.focus();
    }
}

// Receive Messages
socket.on("message", function(msg) {

    let messages = document.getElementById("messages");

    let div = document.createElement("div");

    div.classList.add("message");

    div.innerText = msg;

    messages.appendChild(div);

    messages.scrollTop = messages.scrollHeight;
});

// Enter Key Support
document.addEventListener("DOMContentLoaded", function() {

    document.getElementById("message")
        .addEventListener("keypress", function(event) {

            if (event.key === "Enter") {
                sendMessage();
            }

        });

});

// Auto Focus
window.onload = function() {

    document.getElementById("message").focus();

};
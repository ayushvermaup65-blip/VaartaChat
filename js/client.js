const socket = io("http://localhost:8000");

const form = document.getElementById("send-container");
const messageInput = document.getElementById("messageInp");
const messageContainer = document.querySelector(".container");
var audio = new Audio("sound.mp3");

const append = (message, position) => {
  const messageElement = document.createElement("div");
  messageElement.innerText = message;
  messageElement.classList.add("message", position);
  messageContainer.append(messageElement);
  if (position === "left"){
    audio.play();
  }
};

const userName = window.prompt("Enter your name to join");
// User right 
if (userName) {
  socket.emit("new-user-joined", userName);
  append("You joined the chat", "right");
}

socket.on("user-joined", (userName) => {
  append(`${userName} joined the chat`, "left");
});

// Ye function messages bhejne ke liye hai
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const message = messageInput.value;
  append(`You: ${message}`, "right");
  socket.emit("send", message);
  messageInput.value = "";
});

// message receive karne ke liye
socket.on("receive", (data) => {
  append(`${data.userName}: ${data.message}`, "left");
});

// User left
socket.on("left", (userName) => {
  append(`${userName} left the chat`, "left");
});


console.log("behavior.js is running");

// LISTENER 1: Change the title

const title = document.querySelector(".page-title");
const shoutButton = document.querySelector(".shout-button");

function sayHello() {
  title.textContent = "Hello, welcome to Save the Fit!";
}

shoutButton.addEventListener("click", sayHello);


// LISTENER 2: Copy the email

const email = document.querySelector(".email");
const copyButton = document.querySelector(".copy-email");

function copyEmail() {
  navigator.clipboard.writeText(email.textContent);

  copyButton.textContent = "Copied!";

  setTimeout(function() {
    copyButton.textContent = "Copy our email";
  }, 2000);
}

copyButton.addEventListener("click", copyEmail);
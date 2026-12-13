document.querySelector(".signup-form").addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector(".signup-message").textContent = "Email checked. This demo does not send or store messages.";
});

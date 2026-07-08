// Aqdas Gym Website Script

document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll("a");

    buttons.forEach(function(button) {
        button.addEventListener("mouseover", function() {
            this.style.transform = "scale(1.05)";
            this.style.transition = "0.3s";
        });

        button.addEventListener("mouseout", function() {
            this.style.transform = "scale(1)";
        });
    });

    console.log("Welcome to Aqdas Gym");
});
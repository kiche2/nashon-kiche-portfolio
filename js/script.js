
// Nashon Kiche Professional Portfolio

document.addEventListener("DOMContentLoaded", function () {

    // Highlight navigation link when clicked
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(function(link) {
        link.addEventListener("click", function() {
            navLinks.forEach(function(item) {
                item.classList.remove("active");
            });

            this.classList.add("active");
        });
    });

    // Display current year automatically
    const footer = document.querySelector("footer p");

    if (footer) {
        footer.innerHTML =
            "&copy; " + new Date().getFullYear() +
            " Nashon Kiche. All Rights Reserved.";
    }

    console.log("Nashon Kiche Portfolio loaded successfully.");
});

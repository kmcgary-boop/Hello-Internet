
/* =========================================
   MILESTONE 3 - JAVASCRIPT INTERACTIONS
   ========================================= */

// Enable JavaScript-specific styling
document.documentElement.classList.add("js");


/* =========================================
   INTERACTION 1: MOBILE MENU
   ========================================= */

// Select HTML elements
const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuButton && siteNav) {

    // Function to close the navigation
    function closeMenu() {
        siteNav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰ Menu";
    }

    // Listen for a click on the menu button
    menuButton.addEventListener("click", function () {

        // Toggle the menu's visibility
        const isOpen = siteNav.classList.toggle("is-open");

        // Update accessibility information
        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        // Change the button text
        menuButton.textContent = isOpen
            ? "✕ Close Menu"
            : "☰ Menu";

    });

    // Close the menu when a navigation link is clicked
    siteNav.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", closeMenu);

    });

    // Close the menu when Escape is pressed
    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            menuButton.getAttribute("aria-expanded") === "true"
        ) {
            closeMenu();
            menuButton.focus();
        }

    });

    // Reset menu when switching to desktop size
    const desktopScreen = window.matchMedia(
        "(min-width: 768px)"
    );

    desktopScreen.addEventListener("change", function (event) {

        if (event.matches) {
            closeMenu();
        }

    });
}


/* =========================================
   INTERACTION 2: CONTACT FORM VALIDATION
   ========================================= */

const contactForm = document.querySelector("#contact-form");

if (contactForm) {

    const formStatus = document.querySelector("#form-status");

    // Fields that need validation
    const fields = [
        {
            id: "contact-name",
            errorId: "name-error",
            label: "Name"
        },
        {
            id: "contact-email",
            errorId: "email-error",
            label: "Email"
        },
        {
            id: "contact-message",
            errorId: "message-error",
            label: "Message"
        }
    ];


    // Check whether a field is valid
    function validateField(field) {

        const input = document.querySelector("#" + field.id);
        const error = document.querySelector("#" + field.errorId);

        const value = input.value.trim();

        let errorMessage = "";

        // Check empty fields
        if (value === "") {

            errorMessage = field.label + " is required.";

        }

        // Check email formatting
        else if (field.id === "contact-email") {

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(value)) {

                errorMessage = "Please enter a valid email address.";

            }
        }

        // Display or clear the error message
        error.textContent = errorMessage;

        // Tell screen readers about invalid input
        input.setAttribute(
            "aria-invalid",
            String(errorMessage !== "")
        );

        // Return true when valid
        return errorMessage === "";
    }


    // Clear errors when fields are corrected
    fields.forEach(function (field) {

        const input = document.querySelector("#" + field.id);

        input.addEventListener("input", function () {

            // Recheck fields that previously had errors
            if (input.getAttribute("aria-invalid") === "true") {

                validateField(field);

            }

            // Clear the previous form status
            formStatus.textContent = "";

        });

    });


    // Validate when the user submits the form
    contactForm.addEventListener("submit", function (event) {

        // Stop automatic submission
        event.preventDefault();

        let firstInvalidField = null;

        // Check all three fields
        fields.forEach(function (field) {

            const isValid = validateField(field);

            if (!isValid && firstInvalidField === null) {

                firstInvalidField = document.querySelector(
                    "#" + field.id
                );

            }

        });


        // If errors exist, prevent sending
        if (firstInvalidField !== null) {

            formStatus.textContent =
                "Please correct the highlighted fields.";

            // Move keyboard focus to the first error
            firstInvalidField.focus();

            return;
        }


        // Get valid form values
        const name = document.querySelector(
            "#contact-name"
        ).value.trim();

        const email = document.querySelector(
            "#contact-email"
        ).value.trim();

        const message = document.querySelector(
            "#contact-message"
        ).value.trim();


        // Create the email subject
        const subject = encodeURIComponent(
            "Portfolio Contact from " + name
        );

        // Create the email body
        const body = encodeURIComponent(
            "Name: " + name + "\n" +
            "Email: " + email + "\n\n" +
            "Message:\n" + message
        );

        // Explain the next step
        formStatus.textContent =
            "Your email application should open with your " +
            "message ready. Please click Send there.";

        // Open the user's email application
        window.location.href =
            "mailto:kaitlynmcgary03@gmail.com" +
            "?subject=" + subject +
            "&body=" + body;

    });
}


/* =========================================
   BONUS INTERACTION 3: GITHUB API FETCH
   ========================================= */

const githubProfile = document.querySelector("#github-profile");

if (githubProfile) {

    // Request public GitHub profile information
    fetch("https://api.github.com/users/kmcgary-boop", {
        headers: {
            "Accept": "application/vnd.github+json"
        }
    })

    .then(function (response) {

        // Check for unsuccessful responses
        if (!response.ok) {

            throw new Error("Unable to load GitHub profile.");

        }

        return response.json();

    })

    .then(function (user) {

        // Clear the loading message
        githubProfile.replaceChildren();

        // Create profile heading
        const heading = document.createElement("h3");

        heading.textContent = user.name || user.login;

        // Create public repository count
        const repoCount = document.createElement("p");

        repoCount.textContent =
            "Public Repositories: " + user.public_repos;

        // Create GitHub profile link
        const profileLink = document.createElement("a");

        profileLink.href = "https://github.com/kmcgary-boop";
        profileLink.textContent = "Visit My GitHub";
        profileLink.className = "button";

        profileLink.target = "_blank";
        profileLink.rel = "noopener noreferrer";

        // Display information on the page
        githubProfile.append(
            heading,
            repoCount,
            profileLink
        );

    })

    .catch(function () {

        // Handle network and API errors
        githubProfile.replaceChildren();

        const message = document.createElement("p");

        message.textContent =
            "My GitHub profile is temporarily unavailable.";

        const fallbackLink = document.createElement("a");

        fallbackLink.href = "https://github.com/kmcgary-boop";
        fallbackLink.textContent = "Visit My GitHub Instead";

        githubProfile.append(message, fallbackLink);

    });
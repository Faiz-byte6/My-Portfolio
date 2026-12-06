
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. TYPING ANIMATION
    // =====================================

    const typingElement = document.querySelector(".typing-text");

    if (typingElement) {
        const words = [
            "Frontend Developer",
            "Full Stack Developer",
            "Python Developer",
            "Software Engineer"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {
            const currentWord = words[wordIndex];

            if (deleting) {
                charIndex--;
            } else {
                charIndex++;
            }

            typingElement.textContent =
                currentWord.substring(0, charIndex);

            let delay = deleting ? 50 : 100;

            if (!deleting && charIndex === currentWord.length) {
                deleting = true;
                delay = 1500;
            } else if (deleting && charIndex === 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                delay = 400;
            }

            setTimeout(typeEffect, delay);
        }

        typeEffect();
    }

    // =====================================
    // 2. AUTOMATIC COPYRIGHT YEAR
    // =====================================

    const yearElement = document.querySelector("#current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // =====================================
    // 3. CONTACT FORM VALIDATION
    // =====================================

    const contactForm = document.querySelector("#contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = contactForm.querySelector(
                '[name="name"]'
            )?.value.trim();

            const email = contactForm.querySelector(
                '[name="email"]'
            )?.value.trim();

            const message = contactForm.querySelector(
                '[name="message"]'
            )?.value.trim();

            if (!name || !email || !message) {
                alert("Please fill in all required fields.");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                alert("Please enter a valid email address.");
                return;
            }

            const subject = encodeURIComponent(
                `Portfolio enquiry from ${name}`
            );

            const body = encodeURIComponent(
                `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
            );

            // Replace with your actual email address
            const recipient = "your-email@example.com";

            window.location.href =
                `mailto:${recipient}?subject=${subject}&body=${body}`;
        });
    }

    // =====================================
    // 4. BUTTON RIPPLE EFFECT
    // =====================================

    const buttons = document.querySelectorAll(
        ".btn-primary, .btn-outline"
    );

    buttons.forEach((button) => {
        button.addEventListener("click", (event) => {
            const ripple = document.createElement("span");

            const rect = button.getBoundingClientRect();

            const size = Math.max(rect.width, rect.height);

            ripple.className = "button-ripple";

            ripple.style.width = `${size}px`;
            ripple.style.height = `${size}px`;

            ripple.style.left =
                `${event.clientX - rect.left - size / 2}px`;

            ripple.style.top =
                `${event.clientY - rect.top - size / 2}px`;

            button.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // =====================================
    // 5. CLOSE MENU ON OUTSIDE CLICK
    // =====================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    document.addEventListener("click", (event) => {
        if (
            navLinks &&
            menuToggle &&
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });

});


document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const navItems = document.querySelectorAll(".nav-links a");
    const header = document.querySelector(".header");

    // Mobile navigation menu
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            menuToggle.classList.toggle("active");

            const isExpanded = navLinks.classList.contains("active");
            menuToggle.setAttribute("aria-expanded", isExpanded);
        });
    }

    // Close menu after clicking a navigation link
    navItems.forEach((link) => {
        link.addEventListener("click", () => {
            navLinks?.classList.remove("active");
            menuToggle?.classList.remove("active");
            menuToggle?.setAttribute("aria-expanded", "false");
        });
    });

    // Smooth scrolling to sections
    navItems.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            if (targetId && targetId.startsWith("#")) {
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    event.preventDefault();

                    const headerHeight = header
                        ? header.offsetHeight
                        : 0;

                    const targetPosition =
                        targetSection.getBoundingClientRect().top +
                        window.scrollY -
                        headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    // Highlight active navigation link
    const sections = document.querySelectorAll("section[id]");

    function updateActiveLink() {
        let currentSection = "";

        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 150;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                currentSection = section.getAttribute("id");
            }
        });

        navItems.forEach((link) => {
            link.classList.remove("active");

            if (
                link.getAttribute("href") === `#${currentSection}`
            ) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink();
});


document.addEventListener("DOMContentLoaded", () => {

    // Enable JavaScript animations
    document.body.classList.add("js-enabled");

    // Elements to animate on scroll
    const revealSelectors = [
        ".section-heading",
        ".about-content",
        ".education-card",
        ".skill-card",
        ".timeline-item",
        ".project-card",
        ".achievement-card",
        ".contact-content"
    ];

    const revealElements = document.querySelectorAll(
        revealSelectors.join(", ")
    );

    // Add reveal class to selected elements
    revealElements.forEach((element) => {
        element.classList.add("reveal");
    });

    // Scroll reveal animation
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, observerInstance) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");

                        observerInstance.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach((element) => {
            observer.observe(element);
        });

    } else {

        // Fallback for older browsers
        revealElements.forEach((element) => {
            element.classList.add("visible");
        });

    }

    // Preloader
    const preloader = document.querySelector(".preloader");

    function hidePreloader() {
        if (preloader) {
            preloader.classList.add("hide");
        }
    }

    window.addEventListener("load", hidePreloader);

    if (document.readyState === "complete") {
        hidePreloader();
    }

    // Back-to-top button
    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 400) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }

        });

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

});

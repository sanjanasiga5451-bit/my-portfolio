"use strict";

(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loader = document.querySelector(".page-loader");
    const topButton = document.querySelector(".back-to-top");
    const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
    const sections = Array.from(document.querySelectorAll("section[id]"));

    if (loader) {
        loader.classList.add("is-active");
        window.setTimeout(() => loader.classList.remove("is-active"), reduceMotion ? 0 : 420);
    }

    if (!reduceMotion) {
        const revealSelectors = [
            ".section-heading",
            ".about-block",
            ".passion-card",
            ".quote-box",
            ".education-card",
            ".skill-card",
            ".project-card",
            ".contact-description",
            ".contact-card",
            ".social-box"
        ];
        const revealTargets = new Set();

        revealSelectors.forEach((selector) => {
            document.querySelectorAll(selector).forEach((element, index) => {
                element.classList.add("reveal");
                element.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 75}ms`);
                revealTargets.add(element);
            });
        });

        document.documentElement.classList.add("reveal-ready");

        if ("IntersectionObserver" in window) {
            const revealObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.12,
                rootMargin: "0px 0px -36px 0px"
            });

            revealTargets.forEach((element) => revealObserver.observe(element));
        } else {
            revealTargets.forEach((element) => element.classList.add("is-visible"));
        }
    }

    const updateScrollUI = () => {
        const scrollPosition = window.scrollY || document.documentElement.scrollTop;

        if (topButton) {
            const isVisible = scrollPosition > 520;
            topButton.classList.toggle("is-visible", isVisible);
            topButton.setAttribute("aria-hidden", String(!isVisible));
            topButton.tabIndex = isVisible ? 0 : -1;
        }

        let activeSection = sections[0];
        sections.forEach((section) => {
            if (section.getBoundingClientRect().top <= 150) {
                activeSection = section;
            }
        });

        if (activeSection) {
            navLinks.forEach((link) => {
                if (link.hash === `#${activeSection.id}`) {
                    link.setAttribute("aria-current", "page");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        }
    };

    let scrollUpdatePending = false;
    window.addEventListener("scroll", () => {
        if (!scrollUpdatePending) {
            scrollUpdatePending = true;
            window.requestAnimationFrame(() => {
                updateScrollUI();
                scrollUpdatePending = false;
            });
        }
    }, { passive: true });

    if (topButton) {
        topButton.tabIndex = -1;
        topButton.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: reduceMotion ? "auto" : "smooth"
            });
        });
    }

    updateScrollUI();
})();


// WELCOME LOADER
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(() => {
            loader.classList.add("hide");
        }, 1400);
    }
});


// TYPING ANIMATION
const typingElement = document.getElementById("typing");

const roles = [
    "Full Stack Developer",
    "Frontend Developer",
    "Web Developer",
    "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    if (!typingElement) return;

    const current = roles[roleIndex];

    typingElement.textContent = current.substring(0, charIndex);

    if (!deleting && charIndex < current.length) {
        charIndex++;
        setTimeout(typeEffect, 85);
    } else if (deleting && charIndex > 0) {
        charIndex--;
        setTimeout(typeEffect, 40);
    } else {
        deleting = !deleting;

        if (!deleting) {
            roleIndex = (roleIndex + 1) % roles.length;
        }

        setTimeout(typeEffect, deleting ? 1200 : 300);
    }
}

typeEffect();


// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';
        });
    });
}


// SCROLL REVEAL
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}


// ANIMATED COUNTERS
const counters = document.querySelectorAll(".counter");

if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const counter = entry.target;
            const target = Number(counter.dataset.target);
            const duration = 1800;
            const startTime = performance.now();

            function updateCount(now) {
                const progress = Math.min(
                    (now - startTime) / duration,
                    1
                );

                const eased = 1 - Math.pow(1 - progress, 3);

                counter.textContent =
                    Math.floor(eased * target) + "+";

                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    counter.textContent = target + "+";
                }
            }

            requestAnimationFrame(updateCount);
            counterObserver.unobserve(counter);
        });
    }, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
} else {
    counters.forEach(counter => {
        counter.textContent = counter.dataset.target + "+";
    });
}


// CONTACT FORM
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const type = document.getElementById("type").value;
        const message = document.getElementById("message").value.trim();

        const subject = encodeURIComponent(
            "Portfolio enquiry: " + type
        );

        const body = encodeURIComponent(
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Collaboration Type: " + type + "\n\n" +
            "Message:\n" + message
        );

        if (formStatus) {
            formStatus.textContent =
                "Opening your email application...";
        }

        window.location.href =
            "mailto:jaiswalshreya306@gmail.com?subject=" +
            subject + "&body=" + body;
    });
}


// GITHUB CONTRIBUTIONS
document.addEventListener("DOMContentLoaded", () => {
    const username = "jaiswalshreya306-jpg";

    const calendar = document.getElementById("github-calendar");
    const totalElement = document.getElementById("github-total");

    if (!calendar || !totalElement) return;

    async function loadContributions() {
        calendar.textContent = "Loading contributions...";

        try {
            const response = await fetch(
                `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
            );

            if (!response.ok) {
                throw new Error("API error: " + response.status);
            }

            const data = await response.json();

            if (!data.contributions) {
                throw new Error("Contribution data not found");
            }

            totalElement.textContent =
                data.total.lastYear.toLocaleString("en-IN");

            calendar.innerHTML = "";

            data.contributions.forEach(day => {
                const square = document.createElement("div");

                square.className = `github-day level-${day.level}`;
                square.title =
                    `${day.count} contributions on ${day.date}`;

                calendar.appendChild(square);
            });

        } catch (error) {
            console.error("GitHub Error:", error);

            calendar.textContent =
                "Unable to load contributions. Please try again.";

            totalElement.textContent = "Unavailable";
        }
    }

    loadContributions();
});


// QUICK NAVIGATION + QUICK SEARCH BUTTON
document.addEventListener("DOMContentLoaded", () => {

    const palette = document.getElementById("commandPalette");
    const searchInput = document.getElementById("commandSearch");
    const closeButton = document.getElementById("closePalette");
    const results = document.getElementById("commandResults");
    const openButton = document.getElementById("openPalette");

    if (!palette || !searchInput || !closeButton || !results) {
        console.error("Quick Navigation HTML elements not found!");
        return;
    }

    const buttons = results.querySelectorAll("button");

    function filterSections(query) {
        buttons.forEach(button => {
            const matches = button.textContent
                .toLowerCase()
                .includes(query.toLowerCase());

            button.hidden = !matches;
        });
    }

    function openPalette() {
        palette.classList.add("active");
        palette.setAttribute("aria-hidden", "false");

        searchInput.value = "";
        filterSections("");

        searchInput.focus();
    }

    function closePalette() {
        palette.classList.remove("active");
        palette.setAttribute("aria-hidden", "true");
    }

    // VISIBLE QUICK SEARCH BUTTON
    if (openButton) {
        openButton.addEventListener("click", openPalette);
    }

    // CTRL + K / CMD + K
    document.addEventListener("keydown", event => {
        if (
            (event.ctrlKey || event.metaKey) &&
            event.key.toLowerCase() === "k"
        ) {
            event.preventDefault();
            openPalette();
        }

        if (event.key === "Escape") {
            closePalette();
        }
    });

    // SEARCH SECTIONS
    searchInput.addEventListener("input", () => {
        filterSections(searchInput.value.trim());
    });

    // NAVIGATE TO SECTION
    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const targetId = button.dataset.target;
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                closePalette();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            } else {
                console.error("Section not found:", targetId);
            }
        });
    });

    // CLOSE BUTTON
    closeButton.addEventListener("click", closePalette);

    // CLICK OUTSIDE TO CLOSE
    palette.addEventListener("click", event => {
        if (event.target === palette) {
            closePalette();
        }
    });

});



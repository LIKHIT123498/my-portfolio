// --- Dynamic Project Data Rendering ---
const projectsData = [
    {
        title: "Campus Connect ERP",
        description: "A comprehensive full-stack platform designed to manage academics, student databases, attendance records, and assignments with role-based authentication.",
        github: "https://github.com",
        live: "#"
    },
    {
        title: "AI Resume Screener",
        description: "An automated text extraction and skill-matching pipeline built utilizing REST APIs and backend text-parsing algorithms to streamline recruitment.",
        github: "https://github.com",
        live: "#"
    },
    {
        title: "Emotion-Based Music Recommender",
        description: "An intelligent system integrating a CNN facial emotion recognition model with a dynamic music recommendation backend.",
        github: "https://github.com",
        live: "#"
    }
];

const projectsContainer = document.getElementById("projects-container");

function renderProjects() {
    projectsContainer.innerHTML = projectsData.map(project => `
        <div class="project-card">
            <div class="project-info">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-desc">${project.description}</p>
                <div class="project-links">
                    <a href="${project.github}" target="_blank" class="project-link"><i class="fa-brands fa-github"></i> Code</a>
                    <a href="${project.live}" target="_blank" class="project-link"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>
                </div>
            </div>
        </div>
    `).join("");
}

// --- Mobile Navigation Toggle ---
const hamburger = document.getElementById("hamburger");
const navList = document.querySelector(".nav-list");

hamburger.addEventListener("click", () => {
    navList.classList.toggle("active");
    const icon = hamburger.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});

// Close mobile menu when a nav-link is clicked
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navList.classList.remove("active");
        const icon = hamburger.querySelector("i");
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-xmark");
    });
});

// --- Theme Toggle (Dark/Light Mode) ---
const themeToggleBtn = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;

// Check for saved user preference in localStorage
const savedTheme = localStorage.getItem("theme") || "light";
htmlElement.setAttribute("data-theme", savedTheme);
updateThemeIcon(savedTheme);

themeToggleBtn.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    
    htmlElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggleBtn.querySelector("i");
    if (theme === "light") {
        icon.classList.replace("fa-moon", "fa-sun");
    } else {
        icon.classList.replace("fa-sun", "fa-moon");
    }
}

// --- Contact Form Handling ---
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if(name && email && message) {
        formStatus.style.color = "var(--accent-color)";
        formStatus.textContent = "Thank you! Your message has been sent successfully.";
        contactForm.reset();
        
        setTimeout(() => {
            formStatus.textContent = "";
        }, 4000);
    } else {
        formStatus.style.color = "#ef4444";
        formStatus.textContent = "Please fill out all fields before submitting.";
    }
});

// Initialize rendering on load
window.addEventListener("DOMContentLoaded", renderProjects);
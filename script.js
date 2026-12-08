
// =====================================
// 1. SELECT HTML ELEMENTS
// =====================================

const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");
const themeBtn = document.getElementById("theme-toggle");


// =====================================
// 2. MOBILE MENU
// =====================================

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

});


// Close menu when clicking a navigation link

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});


// =====================================
// 3. DARK / LIGHT MODE
// =====================================

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    // Change theme button icon

    if (document.body.classList.contains("light-mode")) {

        themeBtn.textContent = "☀️";

    } else {

        themeBtn.textContent = "🌙";

    }

});


// =====================================
// 4. ACTIVE NAVIGATION ON SCROLL
// =====================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop - 200) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});


// =====================================
// 5. CONSOLE MESSAGE
// =====================================

console.log("Portfolio Website JavaScript Loaded Successfully!");

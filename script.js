const modeToggle = document.getElementById("modeToggle");
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");
const navLinks = document.querySelectorAll(".nav-link");
const contactForm = document.getElementById("contactForm");
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const messageField = document.getElementById("message");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const formSuccess = document.getElementById("formSuccess");

// Toggle dark mode and store preference in localStorage
modeToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
  const isDark = document.documentElement.classList.contains("dark");
  modeToggle.querySelector(".mode-icon").textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Load saved theme preference
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.documentElement.classList.add("dark");
  modeToggle.querySelector(".mode-icon").textContent = "☀️";
}

// Toggle mobile menu visibility
navToggle.addEventListener("click", () => {
  const isVisible = mainNav.getAttribute("data-visible") === "true";
  mainNav.setAttribute("data-visible", !isVisible);
  navToggle.setAttribute("aria-expanded", String(!isVisible));
});

// Close mobile menu after clicking a navigation link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 760) {
      mainNav.setAttribute("data-visible", "false");
      navToggle.setAttribute("aria-expanded", "false");
    }
    navLinks.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

// Simple contact form validation
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  let hasError = false;

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  formSuccess.textContent = "";

  if (nameField.value.trim().length < 2) {
    nameError.textContent = "Please enter your name.";
    hasError = true;
  }

  if (!emailField.value.trim().match(/^\S+@\S+\.\S+$/)) {
    emailError.textContent = "Please enter a valid email address.";
    hasError = true;
  }

  if (messageField.value.trim().length < 10) {
    messageError.textContent = "Please enter a longer message.";
    hasError = true;
  }

  if (!hasError) {
    formSuccess.textContent = "Thanks! Your message has been sent successfully.";
    contactForm.reset();
  }
});

// Highlight active section link on scroll
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", () => {
  const scrollPosition = window.scrollY + window.innerHeight / 2;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinks.forEach((link) => link.classList.remove("active"));
      if (navLink) navLink.classList.add("active");
    }
  });
});

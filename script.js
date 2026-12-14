/* =========================================================
   EduMate landing page: small bits of JavaScript
   1. Phone menu (open and close)
   2. Header shadow when you scroll
   3. Fade-in effect for sections
   4. Sign-up form check (front-end only, nothing is sent)
   5. Current year in the footer
   ========================================================= */

/* ---------- 1. Phone menu ---------- */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

// Close the menu after tapping a link
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  });
});

/* ---------- 2. Header shadow on scroll ---------- */
const header = document.querySelector(".site-header");

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 10);
}
window.addEventListener("scroll", updateHeader);
updateHeader();

/* ---------- 3. Fade-in sections as they come on screen ---------- */
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // only animate once
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(function (item) {
    observer.observe(item);
  });
} else {
  // Very old browsers: just show everything
  revealItems.forEach(function (item) {
    item.classList.add("visible");
  });
}

/* ---------- 4. Sign-up form ---------- */
const form = document.getElementById("signupForm");
const successMessage = document.getElementById("formSuccess");

// Show or clear an error message under one box
function setError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const errorText = form.querySelector('.error[data-for="' + fieldId + '"]');
  errorText.textContent = message;
  input.closest(".field").classList.toggle("invalid", message !== "");
}

// Clear a box's error as soon as the person fixes it
["name", "email", "role"].forEach(function (fieldId) {
  const input = document.getElementById(fieldId);
  const eventName = input.tagName === "SELECT" ? "change" : "input";
  input.addEventListener(eventName, function () {
    setError(fieldId, "");
  });
});

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const role = form.role.value;
  let isValid = true;

  setError("name", "");
  setError("email", "");
  setError("role", "");
  successMessage.textContent = "";

  if (name.length < 2) {
    setError("name", "Please enter your name.");
    isValid = false;
  }

  // Simple email check: something@something.something
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    setError("email", "Please enter a valid email address.");
    isValid = false;
  }

  if (role === "") {
    setError("role", "Please choose one option.");
    isValid = false;
  }

  if (!isValid) return;

  // Front-end only: we just say thank you and clear the form.
  const firstName = name.split(" ")[0];
  successMessage.textContent = "Thanks, " + firstName + "! You're on the EduMate early access list. 🎉";
  form.reset();
});

/* ---------- 5. Current year in the footer ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

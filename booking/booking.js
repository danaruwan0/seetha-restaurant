// Navbar toggle
const menuIcon = document.getElementById("menu-icon");
const navLinks = document.getElementById("nav-links");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Form submit
const form = document.getElementById("booking-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("✅ Your booking has been submitted! We will contact you soon.");
  form.reset();
});

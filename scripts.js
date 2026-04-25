

const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Menu button for mobile device 
toggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");
});
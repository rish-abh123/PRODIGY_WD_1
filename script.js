// Mobile Menu
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let formMessage = document.getElementById("formMessage");

  if(name === "" || email === "" || message === ""){
    formMessage.textContent = "⚠ Please fill in all fields.";
    formMessage.style.color = "red";
  } else {
    formMessage.textContent = "✅ Message sent successfully!";
    formMessage.style.color = "green";
    this.reset();
  }
});

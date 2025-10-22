document.addEventListener("DOMContentLoaded", function () {
  // Update timestamp every second
  const timeEl = document.getElementById("time-ms");
  if (timeEl) {
    function updateTime() {
      timeEl.textContent = String(Date.now());
    }
    updateTime();
    setInterval(updateTime, 1000);
  }

  // Ensure keyboard focus is visible for interactive items
  document.querySelectorAll("a").forEach(link => link.setAttribute("tabindex", "0"));

  // Contact form validation
  const form = document.getElementById("contact-form");
  const successMsg = document.getElementById("success-msg");

  if (!form) return; // Prevents errors if form doesn't exist

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Reset messages
    document.querySelectorAll(".error-message").forEach(el => el.textContent = "");
    successMsg.style.display = "none";

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    let valid = true;

    // Name validation
    if (!name) {
      document.getElementById("error-name").textContent = "Full name is required.";
      valid = false;
    }

    // Email validation
    if (!email) {
      document.getElementById("error-email").textContent = "Email is required.";
      valid = false;
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      document.getElementById("error-email").textContent = "Please enter a valid email (e.g., name@example.com).";
      valid = false;
    }

    // Subject validation
    if (!subject) {
      document.getElementById("error-subject").textContent = "Subject is required.";
      valid = false;
    }

    // Message validation
    if (!message) {
      document.getElementById("error-message").textContent = "Message is required.";
      valid = false;
    } else if (message.length < 10) {
      document.getElementById("error-message").textContent = "Message must be at least 10 characters.";
      valid = false;
    }

    // Success state
    if (valid) {
      form.reset();
      successMsg.style.display = "block";
      successMsg.style.opacity = "1";
      setTimeout(() => {
        successMsg.style.opacity = "0";
        setTimeout(() => successMsg.style.display = "none", 400);
      }, 4000);
    }
  });
});

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Enquiry form
// Add your Google Apps Script Web App URL below to send leads to Google Sheets.
// Example: const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/XXXXX/exec";
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwfOP-A_yU5Q98fBntSW5K-VR-4_tqYvhE804IfvPrnTXszC63iPNtnyb6sK6qhjLS95Q/exec";

const leadForm = document.getElementById("leadForm");
const formStatus = document.getElementById("formStatus");
const submitButton = leadForm.querySelector('button[type="submit"]');

leadForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const phone = document.getElementById("phone").value.trim();
  if (!/^[6-9]\d{9}$/.test(phone)) {
    formStatus.textContent = "Please enter a valid 10-digit Indian mobile number.";
    return;
  }

  if (!GOOGLE_SCRIPT_URL) {
    formStatus.textContent = "The form design is ready. Connect your Google Sheets form endpoint in script.js to receive enquiries.";
    return;
  }

  const formData = new FormData(leadForm);
  const payload = Object.fromEntries(formData.entries());
  payload.date = new Date().toISOString();

  submitButton.disabled = true;
  submitButton.textContent = "Submitting...";

  try {
    // Google Apps Script web apps commonly accept this no-cors POST pattern.
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: new URLSearchParams(payload)
    });
    formStatus.textContent = "Thank you. Your enquiry has been submitted.";
    leadForm.reset();
  } catch (error) {
    console.error("Lead form submission failed:", error);
    formStatus.textContent = "Something went wrong. Please try again or contact the sales team.";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Submit enquiry <span>↗</span>';
  }
});

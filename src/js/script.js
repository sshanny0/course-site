// Global variables
let selectedPlan = null;
let selectedPrice = 0;

// Initialize app
document.addEventListener("DOMContentLoaded", function () {
  initializeApp();
  setupEventListeners();
  animateCounters();
});

function initializeApp() {
  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}

function setupEventListeners() {
  // Mobile menu toggle
  document
    .getElementById("mobileMenuToggle")
    .addEventListener("click", openMobileMenu);
  document
    .getElementById("closeMobileMenu")
    .addEventListener("click", closeMobileMenu);
  document
    .getElementById("mobileMenuOverlay")
    .addEventListener("click", closeMobileMenu);

  // Form submissions
  document.getElementById("loginForm").addEventListener("submit", handleLogin);
  document
    .getElementById("registerForm")
    .addEventListener("submit", handleRegister);

  // Close modals when clicking outside
  document.addEventListener("click", function (e) {
    if (e.target.classList.contains("modal")) {
      hideModals();
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      hideModals();
      closeMobileMenu();
    }
  });

  // Card input formatting
  document
    .getElementById("cardNumber")
    ?.addEventListener("input", formatCardNumber);
  document
    .getElementById("cardExpiry")
    ?.addEventListener("input", formatCardExpiry);
  document.getElementById("cardCvv")?.addEventListener("input", formatCardCvv);
}

// Mobile menu functions
function openMobileMenu() {
  document.getElementById("mobileMenu").classList.add("open");
  document.getElementById("mobileMenuOverlay").style.display = "block";
  document.body.style.overflow = "hidden";
}

function closeMobileMenu() {
  document.getElementById("mobileMenu").classList.remove("open");
  document.getElementById("mobileMenuOverlay").style.display = "none";
  document.body.style.overflow = "";
}

// Authentication functions
async function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  showLoading("login");

  // Simulate API call
  setTimeout(() => {
    hideLoading("login");
    hideModals();
    showToast("Welcome back! Login successful! 🎉", "success");
  }, 2000);
}

async function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById("registerName").value;
  const email = document.getElementById("registerEmail").value;
  const password = document.getElementById("registerPassword").value;

  showLoading("register");

  // Simulate API call
  setTimeout(() => {
    hideLoading("register");
    hideModals();
    showToast("Account created successfully! Welcome to EduPro! ✨", "success");
  }, 2000);
}

// Course enrollment
function enrollCourse(courseId) {
  showToast("Course enrollment successful! Start learning now! 📚", "success");

  // Animate progress bar
  setTimeout(() => {
    const progressBar = event.target
      .closest(".premium-card")
      .querySelector(".course-progress");
    const progressText = event.target
      .closest(".premium-card")
      .querySelector(".course-progress")
      .parentElement.querySelector("span:last-child");

    progressBar.style.width = "15%";
    progressText.textContent = "15%";
  }, 1000);
}

// Plan selection and payment
function selectPlan(plan, price) {
  selectedPlan = plan;
  selectedPrice = price;

  // Update order summary
  document.getElementById("orderSummary").innerHTML = `
                <div class="flex justify-between items-center mb-4">
                    <span class="text-lg font-semibold text-gray-700">${plan.charAt(0).toUpperCase() + plan.slice(1)} Plan</span>
                    <span class="text-2xl font-bold text-primary">$${price}/month</span>
                </div>
                <div class="space-y-3 mb-6">
                    <div class="flex items-center text-gray-600">
                        <i class="fas fa-check text-success mr-3"></i>
                        <span>${plan === "basic" ? "Access to 50+ courses" : plan === "premium" ? "Unlimited course access" : "Everything in Premium"}</span>
                    </div>
                    <div class="flex items-center text-gray-600">
                        <i class="fas fa-check text-success mr-3"></i>
                        <span>${plan === "basic" ? "Basic certificates" : plan === "premium" ? "Premium certificates" : "Team management"}</span>
                    </div>
                    <div class="flex items-center text-gray-600">
                        <i class="fas fa-check text-success mr-3"></i>
                        <span>${plan === "basic" ? "Community access" : plan === "premium" ? "Priority support" : "Advanced analytics"}</span>
                    </div>
                </div>
                <div class="border-t border-gray-200 pt-4">
                    <div class="flex justify-between items-center text-xl font-bold">
                        <span>Total</span>
                        <span class="text-primary">$${price}.00</span>
                    </div>
                </div>
            `;

  showPaymentModal();
}

function processPayment() {
  const cardNumber = document.getElementById("cardNumber").value;
  const cardExpiry = document.getElementById("cardExpiry").value;
  const cardCvv = document.getElementById("cardCvv").value;
  const cardName = document.getElementById("cardName").value;

  if (!cardNumber || !cardExpiry || !cardCvv || !cardName) {
    showToast("Please fill in all payment details.", "error");
    return;
  }

  showLoading("payment");

  // Simulate payment processing
  setTimeout(() => {
    hideLoading("payment");
    hideModals();
    showToast(
      `Payment successful! Welcome to ${selectedPlan} plan! 💳✨`,
      "success",
    );

    // Reset form
    document.getElementById("paymentForm").reset();
  }, 3000);
}

// Card formatting functions
function formatCardNumber(e) {
  let value = e.target.value.replace(/\s/g, "").replace(/[^0-9]/gi, "");
  let formattedValue = value.match(/.{1,4}/g)?.join(" ") || value;
  e.target.value = formattedValue;
}

function formatCardExpiry(e) {
  let value = e.target.value.replace(/\D/g, "");
  if (value.length >= 2) {
    value = value.substring(0, 2) + "/" + value.substring(2, 4);
  }
  e.target.value = value;
}

function formatCardCvv(e) {
  e.target.value = e.target.value.replace(/\D/g, "").substring(0, 3);
}

// Modal functions
function showLoginModal() {
  hideModals();
  document.getElementById("loginModal").classList.add("show");
  document.getElementById("loginEmail").focus();
}

function showRegisterModal() {
  hideModals();
  document.getElementById("registerModal").classList.add("show");
  document.getElementById("registerName").focus();
}

function showPaymentModal() {
  hideModals();
  document.getElementById("paymentModal").classList.add("show");
  document.getElementById("cardNumber").focus();
}

function hideModals() {
  document.querySelectorAll(".modal").forEach((modal) => {
    modal.classList.remove("show");
  });
}

// Loading states
function showLoading(type) {
  document.getElementById(`${type}ButtonText`).style.display = "none";
  document.getElementById(`${type}Spinner`).style.display = "block";
}

function hideLoading(type) {
  document.getElementById(`${type}ButtonText`).style.display = "block";
  document.getElementById(`${type}Spinner`).style.display = "none";
}

// Toast notifications
function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toast-message");
  const toastIcon = document.getElementById("toast-icon");

  toastMessage.textContent = message;

  const icons = {
    success: "fas fa-check-circle text-success",
    error: "fas fa-exclamation-circle text-danger",
    warning: "fas fa-exclamation-triangle text-warning",
    info: "fas fa-info-circle text-primary",
  };

  toastIcon.innerHTML = `<i class="${icons[type] || icons.success} text-2xl"></i>`;

  toast.classList.add("show");

  setTimeout(() => {
    hideToast();
  }, 5000);
}

function hideToast() {
  document.getElementById("toast").classList.remove("show");
}

// Counter animation
function animateCounters() {
  const counters = document.querySelectorAll(".stats-counter");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.getAttribute("data-target"));
        const duration = 2000;
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const currentValue = Math.floor(target * progress);

          counter.textContent = currentValue.toLocaleString();

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          }
        }

        requestAnimationFrame(updateCounter);
        observer.unobserve(counter);
      }
    });
  });

  counters.forEach((counter) => {
    observer.observe(counter);
  });
}

// Scroll effects
window.addEventListener("scroll", function () {
  const header = document.querySelector("header");
  if (window.scrollY > 100) {
    header.classList.add("shadow-2xl");
  } else {
    header.classList.remove("shadow-2xl");
  }
});

// Add loading animation to buttons
document.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", function () {
    if (!this.disabled && !this.classList.contains("loading")) {
      this.style.transform = "scale(0.98)";
      setTimeout(() => {
        this.style.transform = "";
      }, 150);
    }
  });
});

// Initialize tooltips and other enhancements
function initializeEnhancements() {
  // Add smooth scrolling
  document.documentElement.style.scrollBehavior = "smooth";

  // Add intersection observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-fade-in");
      }
    });
  }, observerOptions);

  // Observe all cards and sections
  document
    .querySelectorAll(".card-hover, .premium-card, .contact-card")
    .forEach((el) => {
      observer.observe(el);
    });
}

// Call enhancements after DOM is loaded
document.addEventListener("DOMContentLoaded", initializeEnhancements);

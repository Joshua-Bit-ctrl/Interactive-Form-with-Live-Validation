const form = document.getElementById("regForm");
const submitBtn = document.getElementById("submitBtn");
const successMsg = document.getElementById("successMsg");

const fields = {
  fullname: document.getElementById("fullname"),
  email: document.getElementById("email"),
  password: document.getElementById("password"),
  confirmPassword: document.getElementById("confirmPassword"),
  dob: document.getElementById("dob"),
};

// Attach real-time validation
Object.values(fields).forEach((input) => {
  input.addEventListener("input", () => {
    validateField(input.id);
    updateSubmitButton();
  });
});

// Separate named validation functions
function validateName(value) {
  if (value.trim().split(/\s+/).length < 2) {
    return "Full name must have at least 2 words";
  }
  return "";
}

function validateEmail(value) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value)) {
    return "Enter a valid email address";
  }
  return "";
}

function validatePassword(value) {
  if (value.length < 12) return "Password must be at least 12 characters";
  if (!/[A-Z]/.test(value)) return "Add an uppercase letter";
  if (!/[a-z]/.test(value)) return "Add a lowercase letter";
  if (!/[0-9]/.test(value)) return "Add a number";
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value))
    return "Add a special character";
  return "";
}

function validateConfirmPassword(value) {
  if (value !== fields.password.value) {
    return "Passwords do not match";
  }
  return "";
}

function validateDOB(value) {
  if (!value) return "Date of birth is required";
  const dob = new Date(value);
  const today = new Date();
  const ageLimit = new Date(
    today.getFullYear() - 18,
    today.getMonth(),
    today.getDate(),
  );
  if (dob > ageLimit) {
    return "You must be at least 18 years old";
  }
  return "";
}

// Central function to run validation for a field
function validateField(fieldId) {
  const input = fields[fieldId];
  const messageSpan = input.nextElementSibling;
  let error = "";

  switch (fieldId) {
    case "fullname":
      error = validateName(input.value);
      break;
    case "email":
      error = validateEmail(input.value);
      break;
    case "password":
      error = validatePassword(input.value);
      break;
    case "confirmPassword":
      error = validateConfirmPassword(input.value);
      break;
    case "dob":
      error = validateDOB(input.value);
      break;
  }

  if (error) {
    messageSpan.textContent = error;
    messageSpan.className = "message error";
    input.className = "invalid";
  } else {
    messageSpan.textContent = "✓";
    messageSpan.className = "message success-icon";
    input.className = "valid";
  }

  // Re-check confirm password if password changes
  if (fieldId === "password") {
    validateField("confirmPassword");
  }
}

// Enable submit only when all fields valid
function updateSubmitButton() {
  const allValid = Object.keys(fields).every((id) => {
    return fields[id].classList.contains("valid");
  });
  submitBtn.disabled = !allValid;
}

// Handle submit
form.addEventListener("submit", (e) => {
  e.preventDefault();
  successMsg.textContent = "Registration successful!";
  form.reset();
  Object.values(fields).forEach((input) => (input.className = ""));
  document
    .querySelectorAll(".message")
    .forEach((span) => (span.textContent = ""));
  submitBtn.disabled = true;
});

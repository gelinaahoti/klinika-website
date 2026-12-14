const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", function () {
    navigation.classList.toggle("show");
  });
}

const passwordButtons = document.querySelectorAll(".show-password");

passwordButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const targetId = button.getAttribute("data-target");
    const passwordInput = document.getElementById(targetId);

    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      button.textContent = "Hide";
    } else {
      passwordInput.type = "password";
      button.textContent = "Show";
    }
  });
});

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");

    if (email === "" || password === "") {
      message.textContent = "Please fill in all fields.";
      message.style.color = "red";
      return;
    }

    message.textContent = "Login form submitted successfully!";
    message.style.color = "green";

    loginForm.reset();
  });
}

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("registerMessage");

    if (password.length < 6) {
      message.textContent = "Password must contain at least 6 characters.";
      message.style.color = "red";
      return;
    }

    if (password !== confirmPassword) {
      message.textContent = "Passwords do not match!";
      message.style.color = "red";
      return;
    }

    if (!document.getElementById("terms").checked) {
      message.textContent = "Please accept the terms and conditions.";
      message.style.color = "red";
      return;
    }

    message.textContent = "Registration completed successfully!";
    message.style.color = "green";

    registerForm.reset();
  });
}

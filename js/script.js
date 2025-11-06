// Redirect from landing page to signin.html
const startBtn = document.getElementById('getStarted');
if (startBtn) {
  startBtn.addEventListener('click', () => {
    window.location.href = 'auth.html';
  });
}

// Auth form switching
 document.addEventListener("DOMContentLoaded", () => {
  const signinForm = document.getElementById("signin-form");
  const signupForm = document.getElementById("signup-form");
  const toSignup = document.getElementById("toSignup");
  const toSignin = document.getElementById("toSignin");

  // Toggle between forms
  toSignup?.addEventListener("click", (e) => {
    e.preventDefault();
    signinForm.classList.remove("active");
    signupForm.classList.add("active");
  });

  toSignin?.addEventListener("click", (e) => {
    e.preventDefault();
    signupForm.classList.remove("active");
    signinForm.classList.add("active");
  });

  // Sign-up form submission
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("signup-name").value.trim();
    const email = document.getElementById("signup-email").value.trim().toLowerCase();
    const phone = document.getElementById("signup-phone").value.trim();
    const password = document.getElementById("signup-password").value.trim();
    const confirm = document.getElementById("signup-confirm").value.trim();

    if (password !== confirm) {
      alert("Passwords do not match.");
      return;
    }

    // Retrieve existing users array or create a new one
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already exists
    if (users.find(u => u.email === email)) {
      alert("Email already registered.");
      return;
    }

    const newUser = { name, email, phone, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // Save currently logged-in user
    localStorage.setItem("user", JSON.stringify(newUser));

    window.location.href = "dashboard.html";
  });

  // Sign-in form submission
  signinForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("signin-email").value.trim().toLowerCase();
    const password = document.getElementById("signin-password").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      alert("Invalid credentials!");
      return;
    }

    // Save the signed-in user
    localStorage.setItem("user", JSON.stringify(user));

    window.location.href = "dashboard.html";
  });
});


// Dashboard card navigation

  document.addEventListener("DOMContentLoaded", () => {
  // Only run on dashboard.html
  if (!window.location.pathname.includes("dashboard.html")) return;

  // Get the user from localStorage, if none, use a test user
  let user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    user = { name: "Blue Rency", email: "rencybungei@gmail.com" };
    localStorage.setItem("user", JSON.stringify(user));
  }

  // Get the first name
  const firstName = user.name.split(" ")[0];

  // Find the existing dashboard header
  const headerDiv = document.querySelector(".dashboard-header");

  if (headerDiv) {
    // Create a container for welcome + logout
    const userDiv = document.createElement("div");
    userDiv.classList.add("dashboard-user");
    userDiv.style.display = "flex";
    userDiv.style.alignItems = "center";
    userDiv.style.marginLeft = "auto"; // pushes it to the right

    // Welcome message
    const welcomeDiv = document.createElement("div");
    welcomeDiv.classList.add("welcome-text");
    welcomeDiv.textContent = `Welcome, ${firstName} 👋`;
    welcomeDiv.style.marginRight = "1rem";

    // Logout button
    const logoutBtn = document.createElement("button");
    logoutBtn.classList.add("logout-btn");
    logoutBtn.textContent = "Logout";
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("user");
      window.location.href = "auth.html";
    });

    // Append welcome and logout to userDiv
    userDiv.appendChild(welcomeDiv);
    userDiv.appendChild(logoutBtn);

    // Append userDiv to existing header
    headerDiv.appendChild(userDiv);
  }

  // Card navigation
  const cards = document.querySelectorAll(".card");
  cards.forEach(card => {
    card.addEventListener("click", () => {
      const page = card.getAttribute("data-page");
      if (page) window.location.href = page;
    });
  });
});

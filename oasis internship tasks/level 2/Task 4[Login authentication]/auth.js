// UTILITIES
function getUsers() {
  const data = localStorage.getItem("users");
  return data ? JSON.parse(data) : [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function setCurrentUser(username) {
  localStorage.setItem("currentUser", username);
}

function getCurrentUser() {
  return localStorage.getItem("currentUser");
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}

// REGISTER
const regForm = document.getElementById("registerForm");
if (regForm) {
  regForm.addEventListener("submit", e => {
    e.preventDefault();
    const username = document.getElementById("regUser").value.trim();
    const password = document.getElementById("regPass").value;
    const msg = document.getElementById("regMsg");

    if (password.length < 4) {
      msg.textContent = "Password must be at least 4 characters.";
      return;
    }

    const users = getUsers();
    if (users.find(u => u.username === username)) {
      msg.textContent = "Username already exists.";
      return;
    }

    users.push({ username, password });
    saveUsers(users);
    msg.style.color = "green";
    msg.textContent = "Registered successfully! Redirecting to login...";
    setTimeout(() => (window.location.href = "login.html"), 1200);
  });
}

// LOGIN
const logForm = document.getElementById("loginForm");
if (logForm) {
  logForm.addEventListener("submit", e => {
    e.preventDefault();
    const username = document.getElementById("logUser").value.trim();
    const password = document.getElementById("logPass").value;
    const msg = document.getElementById("logMsg");

    const users = getUsers();
    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
      msg.textContent = "Invalid username or password.";
      return;
    }

    setCurrentUser(username);
    msg.style.color = "green";
    msg.textContent = "Login successful! Redirecting...";
    setTimeout(() => (window.location.href = "home.html"), 800);
  });
}

// SECURED PAGE
const welcomeText = document.getElementById("welcomeText");
if (welcomeText) {
  const current = getCurrentUser();
  if (!current) {
    // not logged in -> redirect
    window.location.href = "login.html";
  } else {
    welcomeText.textContent = `You are logged in as ${current}. This is a secured page.`;
  }

  const logoutBtn = document.getElementById("logoutBtn");
  logoutBtn.addEventListener("click", logout);
}

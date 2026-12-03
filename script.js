if (localStorage.getItem("game_current_user")) {
    window.location.href = "content.html";
}

function getUsers() {
    return JSON.parse(localStorage.getItem("game_users") || "{}");
}

function saveUsers(users) {
    localStorage.setItem("game_users", JSON.stringify(users));
}

function loginUser(email) {
    localStorage.setItem("game_current_user", email);
    window.location.href = "content.html";
}

document.getElementById("signup-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const platform = document.getElementById("platform").value;
    const message = document.getElementById("message");

    if (!username || !email || !password || !platform) {
        message.textContent = "Please fill in all fields.";
        message.className = "message error";
        return;
    }

    if (password.length < 8) {
        message.textContent = "Password must be at least 8 characters.";
        message.className = "message error";
        return;
    }

    const users = getUsers();
    if (users[email]) {
        message.textContent = "An account with this email already exists.";
        message.className = "message error";
        return;
    }

    users[email] = { username: username, password: password, platform: platform };
    saveUsers(users);
    loginUser(email);
});

document.getElementById("login-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;
    const message = document.getElementById("login-message");

    if (!email || !password) {
        message.textContent = "Please fill in all fields.";
        message.className = "message error";
        return;
    }

    const users = getUsers();
    const user = users[email];

    if (!user) {
        message.textContent = "No account found with this email.";
        message.className = "message error";
        return;
    }

    if (user.password !== password) {
        message.textContent = "Incorrect password.";
        message.className = "message error";
        return;
    }

    loginUser(email);
});

const signupForm = document.getElementById("signup-form");
const loginForm = document.getElementById("login-form");
const toggleSignup = document.getElementById("toggle-signup");
const toggleLogin = document.getElementById("toggle-login");

function showSignup() {
    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    toggleSignup.classList.add("active");
    toggleLogin.classList.remove("active");
}

function showLogin() {
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
    toggleLogin.classList.add("active");
    toggleSignup.classList.remove("active");
}

toggleSignup.addEventListener("click", showSignup);
toggleLogin.addEventListener("click", showLogin);
document.getElementById("go-login").addEventListener("click", function (event) {
    event.preventDefault();
    showLogin();
});
document.getElementById("go-signup").addEventListener("click", function (event) {
    event.preventDefault();
    showSignup();
});

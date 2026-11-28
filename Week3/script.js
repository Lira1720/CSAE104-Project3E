
const screens = document.querySelectorAll(".screen");

function show(id) {
    screens.forEach((screen) => {
        screen.classList.toggle("hidden", screen.id !== id);
    });

    window.scrollTo(0, 0);
}

// SPLASH: show homepage after 2 seconds
setTimeout(() => {
    show("home");
}, 2000);

// OPEN LOGIN AND REGISTER
document.getElementById("loginBtn").addEventListener("click", () => {
    document.getElementById("loginMessage").textContent = "";
    show("login");
});

document.getElementById("registerBtn").addEventListener("click", () => {
    document.getElementById("registerMessage").textContent = "";
    show("register");
});

document.getElementById("openRegister").addEventListener("click", () => {
    document.getElementById("registerMessage").textContent = "";
    show("register");
});

document.getElementById("registerToLogin").addEventListener("click", () => {
    document.getElementById("loginMessage").textContent = "";
    show("login");
});

document.getElementById("backHomeLogin").addEventListener("click", () => {
    show("home");
});

document.getElementById("backHomeRegister").addEventListener("click", () => {
    show("home");
});

// GET REGISTERED USERS
function getUsers() {
    try {
        return JSON.parse(localStorage.getItem("sfnhsUsers")) || [];
    } catch (error) {
        return [];
    }
}

// REGISTER
document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("registerMessage");

    message.style.color = "#b4232d";

    if (password.length < 6) {
        message.textContent = "Password must be at least 6 characters.";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        return;
    }

    const users = getUsers();

    if (users.some(user => user.email === email)) {
        message.textContent = "This email is already registered.";
        return;
    }

    users.push({ name, email, password });

    try {
        localStorage.setItem("sfnhsUsers", JSON.stringify(users));
    } catch (error) {
        message.textContent = "Unable to save account in this browser.";
        return;
    }

    message.style.color = "green";
    message.textContent = "Registration successful! Opening login...";

    document.getElementById("registerForm").reset();

    setTimeout(() => {
        document.getElementById("loginEmail").value = email;
        document.getElementById("loginPassword").value = "";
        document.getElementById("loginMessage").textContent =
            "Account created. Please enter your password.";
        show("login");
    }, 1000);
});

// LOGIN: open homepage only if credentials are correct
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");

    const user = getUsers().find(
        account => account.email === email && account.password === password
    );

    if (!user) {
        message.style.color = "#b4232d";
        message.textContent = "Incorrect email or password.";
        return;
    }

    document.getElementById("welcomeTitle").textContent =
        "Welcome, " + user.name + "!";

    document.getElementById("loginForm").reset();
    message.textContent = "";

    show("home");
});

// LIGHT / DARK MODE
const themeBtn = document.getElementById("themeBtn");

function updateThemeButton() {
    themeBtn.textContent = document.body.classList.contains("dark")
        ? "☀️"
        : "🌙";
}

if (localStorage.getItem("sfnhsTheme") === "dark") {
    document.body.classList.add("dark");
}

updateThemeButton();

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    localStorage.setItem(
        "sfnhsTheme",
        document.body.classList.contains("dark") ? "dark" : "light"
    );

    updateThemeButton();
});

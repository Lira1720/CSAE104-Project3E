
const screens = document.querySelectorAll(".screen");

function show(id) {
    screens.forEach((screen) => {
        screen.classList.toggle("hidden", screen.id !== id);
    });

    window.scrollTo(0, 0);
}

// SPLASH SCREEN
setTimeout(() => {
    show("home");
}, 2000);

// GET MESSAGES
const loginMessage = document.getElementById("loginMessage");
const registerMessage = document.getElementById("registerMessage");

// OPEN LOGIN
document.getElementById("loginBtn").addEventListener("click", () => {
    loginMessage.textContent = "";
    show("login");
});

// OPEN REGISTER
document.getElementById("registerBtn").addEventListener("click", () => {
    registerMessage.textContent = "";
    show("register");
});

// OPEN REGISTER FROM LOGIN
document.getElementById("openRegister").addEventListener("click", () => {
    registerMessage.textContent = "";
    show("register");
});

// OPEN LOGIN FROM REGISTER
document.getElementById("registerToLogin").addEventListener("click", () => {
    loginMessage.textContent = "";
    show("login");
});

// BACK TO HOMEPAGE
document.getElementById("backHomeLogin").addEventListener("click", () => {
    show("home");
});

document.getElementById("backHomeRegister").addEventListener("click", () => {
    show("home");
});

// GET REGISTERED USERS
function getUsers() {
    try {
        const users = JSON.parse(localStorage.getItem("sfnhsUsers"));
        return Array.isArray(users) ? users : [];
    } catch (error) {
        return [];
    }
}

// REGISTER ACCOUNT
document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    registerMessage.style.color = "#b4232d";

    if (!name) {
        registerMessage.textContent = "Please enter your full name.";
        return;
    }

    if (password.length < 6) {
        registerMessage.textContent =
            "Password must be at least 6 characters.";
        return;
    }

    if (password !== confirmPassword) {
        registerMessage.textContent = "Passwords do not match.";
        return;
    }

    const users = getUsers();

    if (users.some((user) => user.email === email)) {
        registerMessage.textContent =
            "This email is already registered.";
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    try {
        localStorage.setItem("sfnhsUsers", JSON.stringify(users));
    } catch (error) {
        registerMessage.textContent =
            "Unable to save your account in this browser.";
        return;
    }

    registerMessage.style.color = "#16803c";
    registerMessage.textContent =
        "Registration successful! Opening login...";

    document.getElementById("registerForm").reset();

    setTimeout(() => {
        document.getElementById("loginEmail").value = email;
        document.getElementById("loginPassword").value = "";

        loginMessage.style.color = "#16803c";
        loginMessage.textContent =
            "Account created. Please enter your password.";

        show("login");
    }, 1000);
});

// LOGIN ACCOUNT
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail")
        .value.trim().toLowerCase();

    const password = document.getElementById("loginPassword").value;

    const user = getUsers().find(
        (account) =>
            account.email === email &&
            account.password === password
    );

    if (!user) {
        loginMessage.style.color = "#b4232d";
        loginMessage.textContent = "Incorrect email or password.";
        return;
    }

    document.getElementById("welcomeTitle").textContent =
        "Welcome, " + user.name + "!";

    document.getElementById("loginForm").reset();
    loginMessage.textContent = "";

    show("home");
});

// LIGHT / DARK MODE
const themeBtn = document.getElementById("themeBtn");

// LOAD SAVED THEME
try {
    if (localStorage.getItem("sfnhsTheme") === "dark") {
        document.body.classList.add("dark");
    }
} catch (error) {
    // Use the default theme if storage is unavailable.
}

// UPDATE THEME ICON
function updateThemeButton() {
    const isDark = document.body.classList.contains("dark");

    themeBtn.textContent = isDark ? "☀️" : "🌙";

    themeBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
}

updateThemeButton();

// TOGGLE THEME
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    try {
        localStorage.setItem(
            "sfnhsTheme",
            document.body.classList.contains("dark") ? "dark" : "light"
        );
    } catch (error) {
        // The theme still changes for this session.
    }

    updateThemeButton();
});

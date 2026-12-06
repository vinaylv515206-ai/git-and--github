// Login Page - Git Branch Practice

function login(username, password) {
    const correctUsername = "admin";
    const correctPassword = "12345";

    if (username === correctUsername && password === correctPassword) {
        console.log("Login successful! Welcome back, " + username);
    } else {
        console.log("Invalid username or password. Please try again.");
    }
}

// Test login
login("admin", "12345");
login("user", "wrongpassword");

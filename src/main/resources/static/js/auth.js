async function loginUser(event) {
  event.preventDefault();

  document.getElementById("message").innerText = "";

  const data = {
    username: document.getElementById("username").value,
    password: document.getElementById("password").value
  };

  const response = await fetch("/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  let result = {};
  try {
    result = await response.json();
  } catch (e) {}

  console.log("Login response:", result);

  if (!response.ok) {
    document.getElementById("message").innerText =
      result.message || "Invalid credentials";
    return;
  }

  localStorage.setItem("token", result.token);
  localStorage.setItem("username", result.username);
  localStorage.setItem("role", result.role);

  if (result.role === "ADMIN") {
    window.location.href = "/admin-home.html";
  } else {
    window.location.href = "/customer-home.html";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("adminLoginForm") || document.getElementById("loginForm");
  if (form) {
    form.addEventListener("submit", loginUser);
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("registerForm");
  const registerResult = document.getElementById("registerResult");

  // Registration page: call REST API to create user with chosen role
  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const payload = {
        fullName: document.getElementById("fullName").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        role: document.getElementById("role").value
      };

      if (registerResult) {
        registerResult.textContent = "Sending request...";
      }

      try {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        });

        const text = await response.text();
        if (registerResult) {
          registerResult.textContent =
            `Status: ${response.status}\n\n` +
            `Response:\n${text}`;
        }
      } catch (err) {
        if (registerResult) {
          registerResult.textContent = "Error: " + err.message;
        }
      }
    });
  }

  // Login page: show a friendly error banner on bad credentials
  const loginErrorBanner = document.querySelector("[data-login-error]");
  if (loginErrorBanner && window.location.search.includes("error")) {
    loginErrorBanner.textContent = "Invalid email or password. Please try again.";
    loginErrorBanner.style.display = "block";
  }

  // Home page: show which role the logged in user has (USER vs ADMIN)
  const roleHomeCard = document.getElementById("roleHomeCard");
  if (roleHomeCard) {
    const greetingEl = document.querySelector("[data-role-greeting]");
    const titleEl = document.getElementById("roleWelcomeTitle");
    const subtitleEl = document.getElementById("roleWelcomeSubtitle");

    const highlightRolePanel = (role) => {
      const panels = document.querySelectorAll(".role-panel");
      panels.forEach((panel) => {
        if (panel.getAttribute("data-role") === role) {
          panel.classList.add("active-role");
        } else {
          panel.classList.remove("active-role");
        }
      });
    };

    const applyRoleToUi = (role) => {
      if (!greetingEl) return;

      if (role === "ADMIN") {
        if (titleEl) titleEl.textContent = "Welcome, Admin";
        if (subtitleEl) subtitleEl.textContent = "You are signed in with administrator privileges.";
        greetingEl.textContent = "You are currently logged in as an ADMIN. You can manage users and system configuration.";
      } else {
        if (titleEl) titleEl.textContent = "Welcome, User";
        if (subtitleEl) subtitleEl.textContent = "You are signed in as a standard application user.";
        greetingEl.textContent = "You are currently logged in as a USER. You can use the app's regular features but cannot change global settings.";
      }

      highlightRolePanel(role || "USER");
    };

    // Fetch the currently authenticated user from the backend
    fetch("/api/users/me")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to load current user (status " + res.status + ")");
        }
        return res.json();
      })
      .then((data) => {
        const role = data && data.role ? data.role : "USER";
        applyRoleToUi(role);
      })
      .catch((err) => {
        if (greetingEl) {
          greetingEl.textContent = "You are logged in, but we could not determine your role (" + err.message + ").";
        }
      });
  }
});


const firebaseConfig = {
  apiKey: "AIzaSyAW1fTMLHObb2bSrE5zlPRsVZCOsEp02sM",
  authDomain: "dhawandigital-9cf53.firebaseapp.com",
  projectId: "dhawandigital-9cf53",
  storageBucket: "dhawandigital-9cf53.firebasestorage.app",
  messagingSenderId: "409554701780",
  appId: "1:409554701780:web:977bb8fc1f0337b8e25a41",
  measurementId: "G-GSXQMWST2S"
};

(async function () {
  try {
    const { initializeApp } = await import(
      "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"
    );

    const {
      getAuth,
      GoogleAuthProvider,
      signInWithPopup,
      signOut,
      onAuthStateChanged
    } = await import(
      "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js"
    );

    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const provider = new GoogleAuthProvider();

    window.ddAuth = auth;

    // Add a visible login option on pages without one
    if (!document.querySelector("[data-login]")) {
      const loginButton = document.createElement("button");
      loginButton.type = "button";
      loginButton.textContent = "Login with Google";
      loginButton.setAttribute("data-login", "");

      loginButton.style.cssText = `
        position:fixed;
        right:16px;
        bottom:18px;
        z-index:99999;
        padding:13px 18px;
        border:0;
        border-radius:10px;
        background:#2878ff;
        color:white;
        font-weight:700;
        cursor:pointer;
        box-shadow:0 5px 20px #0005;
      `;

      document.body.appendChild(loginButton);
    }

    // Google Login
    document.querySelectorAll("[data-login]").forEach(button => {
      button.addEventListener("click", async event => {
        event.preventDefault();

        try {
          await signInWithPopup(auth, provider);
          alert("Login successful!");
          window.location.reload();
        } catch (error) {
          console.error(error);
          alert("Login failed: " + error.message);
        }
      });
    });

    // Logout
    document.querySelectorAll("[data-logout]").forEach(button => {
      button.addEventListener("click", async event => {
        event.preventDefault();

        try {
          await signOut(auth);
          window.location.href = "index.html";
        } catch (error) {
          alert("Logout failed: " + error.message);
        }
      });
    });

    // Login status
    onAuthStateChanged(auth, user => {
      window.ddCurrentUser = user || null;

      document.querySelectorAll("[data-login]").forEach(el => {
        el.style.display = user ? "none" : "";
      });

      document.querySelectorAll("[data-logout]").forEach(el => {
        el.style.display = user ? "" : "none";
      });

      document.querySelectorAll("[data-user-email]").forEach(el => {
        el.textContent = user ? user.email : "Guest";
      });

      document.querySelectorAll('a[href="profile.html"]').forEach(el => {
        el.style.display = user ? "" : "none";
      });

      // Protect application links
      document.querySelectorAll("[data-apply-link]").forEach(link => {
        link.addEventListener("click", event => {
          if (!auth.currentUser) {
            event.preventDefault();
            alert("Please login with Google before applying.");
            window.location.href = "index.html";
          }
        });
      });

      // Protect user pages
      const protectedPages = [
        "profile.html",
        "settings.html"
      ];

      const currentPage = window.location.pathname
        .split("/")
        .pop();

      if (!user && protectedPages.includes(currentPage)) {
        window.location.href = "index.html";
      }
    });

  } catch (error) {
    console.error("DHAWAN DIGITAL Firebase Error:", error);
    alert("Website connection error. Please check your internet connection.");
  }
})();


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

    // Google Login
    document.querySelectorAll("[data-login]").forEach(button => {
      button.addEventListener("click", async event => {
        event.preventDefault();

        try {
          await signInWithPopup(auth, provider);
          alert("Login successful!");
          window.location.reload();
        } catch (error) {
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
          alert(error.message);
        }
      });
    });

    // Login Status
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

      // Protect restricted pages
      const protectedPages = [
        "profile.html",
        "settings.html",
        "admin.html"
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

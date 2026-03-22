// js/auth.js

import { auth } from "./firebase.js";
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// Get elements safely
const loginSection = document.getElementById("loginSection");
const dashboard = document.getElementById("dashboard");
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

// 🔐 LOGIN FUNCTION
loginBtn?.addEventListener("click", async () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("Please enter email and password.");
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    alert("Login successful 🎉");
  } catch (error) {
    alert(error.message);
  }
});

// 👀 LISTEN FOR AUTH STATE CHANGES
onAuthStateChanged(auth, (user) => {
  if (user) {
    // If logged in → show dashboard
    loginSection.classList.add("hidden");
    dashboard.classList.remove("hidden");
  } else {
    // If logged out → show login screen
    loginSection.classList.remove("hidden");
    dashboard.classList.add("hidden");
  }
});

// 🚪 LOGOUT FUNCTION
logoutBtn?.addEventListener("click", async () => {
  try {
    await signOut(auth);
    alert("Logged out successfully.");
  } catch (error) {
    alert(error.message);
  }
});
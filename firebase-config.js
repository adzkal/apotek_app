// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Konfigurasi Firebase Anda
// GANTI dengan konfigurasi dari Firebase Console Anda
const firebaseConfig = {
  apiKey: "AIzaSyCo3FJqN-OSFE-ot0n1YFco1-_Yg20bcoE",
  authDomain: "apotek-app-582b6.firebaseapp.com",
  projectId: "apotek-app-582b6",
  storageBucket: "apotek-app-582b6.firebasestorage.app",
  messagingSenderId: "861292414010",
  appId: "1:861292414010:web:2456f74c7debf3d4c16103"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
const db = getFirestore(app);
const auth = getAuth(app);

// Export untuk digunakan di file lain
export { db, auth };
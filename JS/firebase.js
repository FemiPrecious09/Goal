// Import the Firebase SDKs from Google's CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// Your Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyC6XA...K3gik-U",
  authDomain: "goal-tracker-1205c.firebaseapp.com",
  projectId: "goal-tracker-1205c",
  storageBucket: "goal-tracker-1205c.firebasestorage.app",
  messagingSenderId: "512975379433",
  appId: "1:512975379433:web:23ef343749335fdd644978"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Optional: test your connection
console.log("✅ Firebase connected successfully!");

// Export db for use in other JS files
export { db, collection, addDoc, getDocs };
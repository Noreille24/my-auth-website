// Import the functions you need from the SDKs you need
//  RIGHT (Uses full URLs for the browser)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCgLEfdMbeAbziOt9jRNKtgP-odsc-duhI",
  authDomain: "simpleform-5810c.firebaseapp.com",
  projectId: "simpleform-5810c",
  storageBucket: "simpleform-5810c.firebasestorage.app",
  messagingSenderId: "936334454581",
  appId: "1:936334454581:web:e81349ee46116c020f267c",
  measurementId: "G-W8QRT6C65L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Handle Sign Up
document.getElementById('signup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            alert('Account created successfully! Welcome ' + userCredential.user.email);
        })
        .catch((error) => {
            alert('Error: ' + error.message);
        });
});

// Handle Login
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            alert('Logged in successfully!');
        })
        .catch((error) => {
            alert('Error: ' + error.message);
        });
});

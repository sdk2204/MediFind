import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { getDatabase, ref, get } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyBNyyvJEIFZSN-fXHYDlj9KxFw8Sl9N4-g",
    authDomain: "medifind-b0dad.firebaseapp.com",
    databaseURL: "https://medifind-b0dad-default-rtdb.firebaseio.com",
    projectId: "medifind-b0dad",
    storageBucket: "medifind-b0dad.firebasestorage.app",
    messagingSenderId: "692257444582",
    appId: "1:692257444582:web:058a49ab1be8e46e5e2127"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', { 'size': 'invisible' });

document.getElementById('send-code').addEventListener('click', () => {
    const phoneNumber = document.getElementById('phone-number').value;
    const appVerifier = window.recaptchaVerifier;

    signInWithPhoneNumber(auth, phoneNumber, appVerifier)
        .then((confirmationResult) => {
            window.confirmationResult = confirmationResult;
            document.getElementById('phone-section').style.display = 'none';
            document.getElementById('otp-section').style.display = 'block';
            document.getElementById('auth-title').innerText = "Enter OTP";
        }).catch((error) => alert(error.message));
});

document.getElementById('verify-code').addEventListener('click', () => {
    const code = document.getElementById('otp-code').value;
    window.confirmationResult.confirm(code).then((result) => {
        const user = result.user;
        // Check if user exists in RTDB
        get(ref(db, 'doctors/' + user.uid)).then((snapshot) => {
            if (snapshot.exists()) {
                window.location.href = 'doctor-dashboard.html';
            } else {
                window.location.href = 'doctor-register.html';
            }
        });
    }).catch(() => alert("Invalid OTP"));
});
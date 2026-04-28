import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-database.js";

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

document.getElementById('complete-reg').addEventListener('click', () => {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            set(ref(db, 'doctors/' + user.uid), {
                name: document.getElementById('reg-name').value,
                type: document.getElementById('reg-type').value,
                location: document.getElementById('reg-location').value,
                homeVisit: document.getElementById('reg-home').checked,
                isAvailable: true,
                distance: Math.floor(Math.random() * 10) + 1
            }).then(() => window.location.href = 'doctor-dashboard.html');
        }
    });
});
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { getDatabase, ref, onValue, update } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-database.js";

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

onAuthStateChanged(auth, (user) => {
    if (!user) { window.location.href = 'doctor-login.html'; return; }

    const docRef = ref(db, 'doctors/' + user.uid);
    onValue(docRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
            document.getElementById('welcome-name').innerText = "Welcome, " + data.name;
            document.getElementById('doc-details').innerText = `${data.type} | ${data.location}`;
            const indicator = document.getElementById('status-indicator');
            indicator.innerText = data.isAvailable ? "🟢 YOU ARE CURRENTLY ONLINE" : "🔴 YOU ARE CURRENTLY OFFLINE";
            indicator.className = "status-box " + (data.isAvailable ? "online" : "offline");
            window.currentStatus = data.isAvailable;
        }
    });

    document.getElementById('toggle-availability').addEventListener('click', () => {
        update(docRef, { isAvailable: !window.currentStatus });
    });
});

document.getElementById('logout').addEventListener('click', () => {
    signOut(auth).then(() => window.location.href = 'index.html');
});
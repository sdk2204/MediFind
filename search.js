import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-database.js";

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
const db = getDatabase(app);

document.addEventListener('DOMContentLoaded', () => {
    const list = document.getElementById('doctor-list');
    const dbRef = ref(db, 'doctors');
    let allDocs = [];

    onValue(dbRef, (snapshot) => {
        const data = snapshot.val();
        allDocs = data ? Object.values(data) : [];
        render(allDocs);
    });

    function render(docs) {
        list.innerHTML = docs.map(d => `
            <div class="doctor-card ${d.isAvailable ? '' : 'offline-style'}">
                <h3>${d.name}</h3>
                <p><strong>${d.type}</strong></p>
                <p>${d.location} | ${d.distance}km away</p>
                <p>Status: ${d.isAvailable ? '🟢 Available' : '🔴 Offline'}</p>
                <button onclick="alert('Booking feature coming soon!')" ${d.isAvailable ? '' : 'disabled'}>Book Now</button>
            </div>
        `).join('') || '<p>No doctors found.</p>';
    }

    document.getElementById('search-button').addEventListener('click', () => {
        const loc = document.getElementById('location').value.toLowerCase();
        const type = document.getElementById('doctor-type').value;
        const avail = document.getElementById('available-only').checked;

        const filtered = allDocs.filter(d => 
            (!loc || d.location.toLowerCase().includes(loc)) &&
            (!type || d.type === type) &&
            (!avail || d.isAvailable)
        );
        render(filtered);
    });

    document.getElementById('emergency-button').addEventListener('click', () => {
        const emergency = allDocs.filter(d => d.isAvailable).sort((a,b) => a.distance - b.distance).slice(0,3);
        render(emergency);
    });

    document.getElementById('location-button').addEventListener('click', () => {
        const sorted = [...allDocs].sort((a,b) => a.distance - b.distance);
        render(sorted);
    });
});
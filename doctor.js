import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getDatabase, ref, push, set } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-database.js";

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

document.getElementById('submit-doc').addEventListener('click', () => {
    const name = document.getElementById('doc-name').value;
    const type = document.getElementById('doc-type').value;
    const location = document.getElementById('doc-location').value;
    const isAvailable = document.getElementById('doc-available').checked;
    const homeVisit = document.getElementById('doc-homevisit').checked;
    const messageDiv = document.getElementById('message');

    if (!name || !location) {
        alert("Please fill in all fields");
        return;
    }

    const doctorsRef = ref(db, 'doctors');
    const newDocRef = push(doctorsRef);

    set(newDocRef, {
        name: name,
        type: type,
        location: location,
        distance: Math.floor(Math.random() * 10) + 1, // Default random distance for demo
        isAvailable: isAvailable,
        homeVisit: homeVisit
    }).then(() => {
        messageDiv.innerText = "Doctor added successfully!";
        messageDiv.className = "msg success";
        // Clear form
        document.getElementById('doc-name').value = "";
        document.getElementById('doc-location').value = "";
    }).catch((error) => {
        console.error("Error adding doctor: ", error);
    });
});
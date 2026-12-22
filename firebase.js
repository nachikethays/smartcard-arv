
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
    getAuth,
    signInAnonymously
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyB1hwQhMr_Q50uhKZ_RL8ox_2dYXGUhJqI",
    authDomain: "myproject-7dbf3.firebaseapp.com",
    projectId: "myproject-7dbf3",
    storageBucket: "myproject-7dbf3.firebasestorage.app",
    messagingSenderId: "337950649892",
    appId: "1:337950649892:web:87ab22cd415967c9be32b1"
    
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
const auth = getAuth(app);

// Initialize Firestore
const db = getFirestore(app);

// Sign in anonymously
const authReady = signInAnonymously(auth)
    .then((result) => {
        console.log("Firebase connected!");
        console.log("User ID:", result.user.uid);
        return result.user;
    })
    .catch((error) => {
        console.error("Firebase error:", error);
        throw error;
    });

// Export Firebase services
export { app, auth, db,authReady };

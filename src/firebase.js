import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAgRdz8PXuTFlDhJPZu8oObJCKDV-OGewE",
    authDomain: "card-app-988fe.firebaseapp.com",
    projectId: "card-app-988fe",
    storageBucket: "card-app-988fe.firebasestorage.app",
    messagingSenderId: "433632752923",
    appId: "1:433632752923:web:9d4c84385f1e93a6310fbe"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

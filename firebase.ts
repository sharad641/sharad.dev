import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyB3UXBl-S6ntM544Qr2kCM-Ooh9aviQroU",
    authDomain: "ticket-aacbc.firebaseapp.com",
    projectId: "ticket-aacbc",
    storageBucket: "ticket-aacbc.firebasestorage.app",
    messagingSenderId: "924112210878",
    appId: "1:924112210878:web:7b35cf0d14a679f79747ef",
    measurementId: "G-989PMDSYGK",
    databaseURL: "https://ticket-aacbc-default-rtdb.firebaseio.com"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const database = getDatabase(app);
const googleProvider = new GoogleAuthProvider();

export { database, analytics, auth, googleProvider };

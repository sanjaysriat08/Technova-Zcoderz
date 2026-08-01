import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBPeYe0iZOQhu9cGvHJcefHgGCaABot7Ok",
  authDomain: "grm-6f14b.firebaseapp.com",
  projectId: "grm-6f14b",
  storageBucket: "grm-6f14b.firebasestorage.app",
  messagingSenderId: "709656651370",
  appId: "1:709656651370:web:104f42154dd6fcc5c58c13"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export { auth, db, app, googleProvider };

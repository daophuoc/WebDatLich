// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD_nBgmROHFC8DmQWMkr5bqeac0zAz_d58",
  authDomain: "login-acc-e535a.firebaseapp.com",
  projectId: "login-acc-e535a",
  storageBucket: "login-acc-e535a.appspot.com",
  messagingSenderId: "1050868320687",
  appId: "1:1050868320687:web:0557fdc89b8f9f566f875a",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();
export { auth, googleProvider, signInWithPopup, db };

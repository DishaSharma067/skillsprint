import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
 
  apiKey: "AIzaSyDbV72qQgB7mC17tax-JSehHHjuP5aqco0",
  authDomain: "skillsprint-79525.firebaseapp.com",
  projectId: "skillsprint-79525",
  storageBucket: "skillsprint-79525.firebasestorage.app",
  messagingSenderId: "550458637234",
  appId: "1:550458637234:web:754a2b582c6f2a6d1ec2ab",
  measurementId: "G-6PQ80X8NFZ"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: "select_account",
});


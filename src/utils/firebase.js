import { getAuth } from "firebase/auth";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBtXq0dLD6Lge3GGHmpMRo3pnqfphJlQY0",
  authDomain: "provibes.firebaseapp.com",
  projectId: "provibes",
  storageBucket: "provibes.firebasestorage.app",
  messagingSenderId: "713427517226",
  appId: "1:713427517226:web:9ab9a39e60568dc4b7a853",
  measurementId: "G-VY7E28L2Q6",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();

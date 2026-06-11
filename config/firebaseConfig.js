// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAZP4zBdDRN-gyQvnq2knhK0ibKL5ESKXY",
  authDomain: "ayudantiacafeteria.firebaseapp.com",
  projectId: "ayudantiacafeteria",
  storageBucket: "ayudantiacafeteria.firebasestorage.app",
  messagingSenderId: "150896995021",
  appId: "1:150896995021:web:65a9196a15942af9595784",
  measurementId: "G-L47D2HK906"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
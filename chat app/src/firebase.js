// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCEwHoACKWQmBC3vDNPV9eloJRaFKdaU1Q",
  authDomain: "affable-bivouac-470107-g1.firebaseapp.com",
  projectId: "affable-bivouac-470107-g1",
  storageBucket: "affable-bivouac-470107-g1.firebasestorage.app",
  messagingSenderId: "222323209903",
  appId: "1:222323209903:web:68d22ad248c7c083d7865a",
  measurementId: "G-VQ1481V310"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
export {auth, app,db}
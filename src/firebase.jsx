import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCeRGGI0-NXnyT-HMPkHIs7b8Ixk5pp2jE",
  authDomain: "turisconecta-8700b.firebaseapp.com",
  projectId: "turisconecta-8700b",
  storageBucket: "turisconecta-8700b.firebasestorage.app",
  messagingSenderId: "877559510302",
  appId: "1:877559510302:web:accc721774ca146f23450f",
  measurementId: "G-6MXNM0Q6VE",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);

// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCcuICg2hwwuGk6KKZ3VufJDf_cqFd7u6Q",
  authDomain: "review-92245.firebaseapp.com",
  projectId: "review-92245",
  storageBucket: "review-92245.appspot.com", // fixed small typo
  messagingSenderId: "733559573725",
  appId: "1:733559573725:web:e74ddbd1d3c017a3431f34",
  measurementId: "G-3S1KGGB30T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication & Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;

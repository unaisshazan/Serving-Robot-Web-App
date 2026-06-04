// Import the functions you need from the SDKs you need
import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getAnalytics, Analytics, isSupported } from "firebase/analytics";
import { getFirestore, Firestore } from "firebase/firestore";
import { getStorage, FirebaseStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD_-I8TfgNAfV-rxKEXhh-eLKn92yHrTzE",
  authDomain: "premiumauthorservice.firebaseapp.com",
  projectId: "premiumauthorservice",
  storageBucket: "premiumauthorservice.firebasestorage.app",
  messagingSenderId: "840863788723",
  appId: "1:840863788723:web:b5622658d8a1bebee40ac6",
  measurementId: "G-Z7QJF0582Q"
};

// Initialize Firebase
let app: FirebaseApp;
let analytics: Analytics | null = null;
let db: Firestore;
let storage: FirebaseStorage;

// Check if Firebase is already initialized (to avoid multiple initializations)
if (typeof window !== "undefined" && !getApps().length) {
  app = initializeApp(firebaseConfig);
  
  // Initialize Firestore
  db = getFirestore(app);
  
  // Initialize Storage
  storage = getStorage(app);
  
  // Initialize Analytics only on client side and if supported
  if (typeof window !== "undefined") {
    isSupported().then((supported) => {
      if (supported) {
        analytics = getAnalytics(app);
      }
    });
  }
} else if (typeof window !== "undefined" && getApps().length > 0) {
  app = getApps()[0];
  db = getFirestore(app);
  storage = getStorage(app);
  
  // Get analytics if already initialized
  if (typeof window !== "undefined") {
    isSupported().then((supported) => {
      if (supported) {
        try {
          analytics = getAnalytics(app);
        } catch (e) {
          // Analytics already initialized
          analytics = null;
        }
      }
    });
  }
} else {
  // Server-side: create minimal app instance
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  storage = getStorage(app);
}

export { app, analytics, db, storage };

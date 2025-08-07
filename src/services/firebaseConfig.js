// src/services/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { initializeFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

// ✅ Your Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyDWbtYGlDzKkasdE-KBrysJQjcOZpbzOuA",
  authDomain: "chefsmarcheapp.firebaseapp.com",
  projectId: "chefsmarcheapp",
  storageBucket: "chefsmarcheapp.firebasestorage.app",
  messagingSenderId: "913847721001",
  appId: "1:913847721001:web:f66478e5beb3bdf3199038",
  measurementId: "G-L6C7WCRCCT",
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Auth (with persistence for RN)
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// ✅ Initialize Firestore (Long polling fix for RN/Expo)
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
  useFetchStreams: false,
});







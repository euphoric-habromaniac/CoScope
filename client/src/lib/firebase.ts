import { initializeApp } from "firebase/app";
import { getAuth, signInWithRedirect, GoogleAuthProvider, getRedirectResult, signOut, type User } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyAXNrr_yyTnkQch2rphB7-pQgg7Lo3G9hU",
  authDomain: "coscope-hackathon-aug2025-1024.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "coscope-hackathon-aug2025-1024",
  storageBucket: "coscope-hackathon-aug2025-1024.firebasestorage.app",
  messagingSenderId: "316814584990",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:316814584990:web:ec83e92a37fa90e0095f8f",
  measurementId: "G-TQBGY6FSKB"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export function signInWithGoogle() {
  return signInWithRedirect(auth, provider);
}

export function handleRedirect() {
  return getRedirectResult(auth);
}

export function signOutUser() {
  return signOut(auth);
}

export { User };

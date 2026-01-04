import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration
// Using the provided credentials directly for easier deployment
const getEnv = (key: string) => {
  // @ts-ignore
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    // @ts-ignore
    return import.meta.env[`VITE_${key}`];
  }
  // @ts-ignore
  if (typeof process !== 'undefined' && process.env) {
    // @ts-ignore
    return process.env[`REACT_APP_${key}`];
  }
  return '';
};

const firebaseConfig = {
  apiKey: getEnv('FIREBASE_API_KEY') || "AIzaSyBZgq2R2nojqAAkMZD1TBXKWKnUm5iqcDE",
  authDomain: getEnv('FIREBASE_AUTH_DOMAIN') || "oxygen-poribar.firebaseapp.com",
  projectId: getEnv('FIREBASE_PROJECT_ID') || "oxygen-poribar",
  storageBucket: getEnv('FIREBASE_STORAGE_BUCKET') || "oxygen-poribar.firebasestorage.app",
  messagingSenderId: getEnv('FIREBASE_MESSAGING_SENDER_ID') || "190081707597",
  appId: getEnv('FIREBASE_APP_ID') || "1:190081707597:web:cac9082e5ca85cfdd5f604"
};

// Check if config is present before initializing
const isConfigured = !!firebaseConfig.apiKey;

if (!isConfigured) {
  console.warn("Firebase config missing. Running in local/offline mode.");
}

export const app = isConfigured ? initializeApp(firebaseConfig) : null;
export const db = isConfigured ? getFirestore(app!) : null;
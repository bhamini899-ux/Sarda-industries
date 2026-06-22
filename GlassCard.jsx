// ─────────────────────────────────────────────────────────────────────────
// FIREBASE CONFIG — placeholder. The app runs fully without this
// (using localStorage mock data). When you're ready to connect a real
// Firestore project, follow /docs/FIREBASE_SETUP_GUIDE.md:
//
//   1. Create a Firebase project at https://console.firebase.google.com
//   2. Copy your project's firebaseConfig object below
//   3. In dataService.js, swap each function body with the Firestore
//      equivalent shown in the inline comment above it
//   4. In AuthContext.jsx, swap login/logout with Firebase Auth calls
// ─────────────────────────────────────────────────────────────────────────

import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

// Replace these values with your real Firebase project config:
const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT_ID.appspot.com',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID',
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)
export const auth = getAuth(app)

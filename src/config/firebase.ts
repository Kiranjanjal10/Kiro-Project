import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// TODO: Replace with your Firebase project configuration
// Get these values from Firebase Console > Project Settings > General
const firebaseConfig = {
  apiKey: 'AIzaSyBVi7nnQidd5Ugq5Kz-fEjgK4TntE_AVHE',
  authDomain: 'unit-converter-63e56.firebaseapp.com',
  projectId: 'unit-converter-63e56',
  storageBucket: 'unit-converter-63e56.firebasestorage.app',
  messagingSenderId: '90284094172',
  appId: '1:90284094172:web:b781dc62c938bd959d7a19',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;

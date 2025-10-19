import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyCnf7cdWVJLbhzLPIeY-u6HHljOikjX5i8",
  authDomain: "hackathone-f61c8.firebaseapp.com",
  projectId: "hackathone-f61c8",
  storageBucket: "hackathone-f61c8.firebasestorage.app",
  messagingSenderId: "665445877903",
  appId: "1:665445877903:web:494c0c999ba4a9d3d248fa",
  measurementId: "G-FSX990992E",
};

const app = initializeApp(firebaseConfig);
 const auth = getAuth(app);
const db = getFirestore(app);

 export {auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged}
 export {db}
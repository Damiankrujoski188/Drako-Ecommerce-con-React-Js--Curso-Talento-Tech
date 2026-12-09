// Import the functions you need from the SDKs you need
import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration

//1- Esto no se deberia compartir en un proyecto real
//2- A futuro se reemplaza por variables de entorno y archivo .env
const firebaseConfig = {
  apiKey: "AIzaSyBZzMMpdauH4aL95C0t5To5vot3yJQYMNk",
  authDomain: "drako-store-ecc.firebaseapp.com",
  projectId: "drako-store-ecc",
  storageBucket: "drako-store-ecc.firebasestorage.app",
  messagingSenderId: "1054744098665",
  appId: "1:1054744098665:web:121e5baed08d372fff2ff8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
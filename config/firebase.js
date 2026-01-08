// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD5D1b95GZzkzxoFFXFraHAULiaImhL4fE",
  authDomain: "codecache-c0273.firebaseapp.com",
  projectId: "codecache-c0273",
  storageBucket: "codecache-c0273.firebasestorage.app",
  messagingSenderId: "939141527848",
  appId: "1:939141527848:web:d46966754ae71e405f381d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export { db };

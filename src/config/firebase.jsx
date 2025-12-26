import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDT9CK8rVjcFyCj3HXjp9LXY1ysfn7lo7g",
  authDomain: "fir-course-7e0ac.firebaseapp.com",
  projectId: "fir-course-7e0ac",
  storageBucket: "fir-course-7e0ac.firebasestorage.app",
  messagingSenderId: "731235708416",
  appId: "1:731235708416:web:994fadd8e8bf878e99f2e5",
  measurementId: "G-6CVHFNFD8H",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export { auth };

const googleProvider = new GoogleAuthProvider();
export { googleProvider };

const db = getFirestore(app);
export { db };

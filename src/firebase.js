import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDETtLlhPYYI05kndZGQCtCBW6fq320z4Y",
  authDomain: "crud-app-18.firebaseapp.com",
  projectId: "crud-app-18",
  storageBucket: "crud-app-18.firebasestorage.app",
  messagingSenderId: "628197965566",
  appId: "1:628197965566:web:bf2833b28ed0606c75afaf"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
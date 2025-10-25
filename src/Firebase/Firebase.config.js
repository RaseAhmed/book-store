// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBb3nFwOXkUK_ivBMBiosVb1vaGbYMML2A",
  authDomain: "e-books-online-74232.firebaseapp.com",
  projectId: "e-books-online-74232",
  storageBucket: "e-books-online-74232.firebasestorage.app",
  messagingSenderId: "272276265061",
  appId: "1:272276265061:web:5820aea472009db375ce8c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app
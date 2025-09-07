 // Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAXwNZqoEyaUokFEo_Keqoq9xOJtS4B5S0",
  authDomain: "propaganda-agency.firebaseapp.com",
  projectId: "propaganda-agency",
  storageBucket: "propaganda-agency.firebasestorage.app",
  messagingSenderId: "431667312510",
  appId: "1:431667312510:web:37ce41731d16696d0b252f",
  measurementId: "G-NLD88KPZ46"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
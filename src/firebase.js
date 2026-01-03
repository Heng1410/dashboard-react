// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCdpijbl2xEH4mGygYbBu0-uswg7tSV4yk",
  authDomain: "react-fake-store.firebaseapp.com",
  projectId: "react-fake-store",
  storageBucket: "react-fake-store.firebasestorage.app",
  messagingSenderId: "971349120786",
  appId: "1:971349120786:web:0ff48d38f75b9fc63a45cb",
  measurementId: "G-PDBNS9P86G"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
// export const auth = getAuth(app);
const analytics = getAnalytics(app);
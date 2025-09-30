// Import the functions you need from the SDKs
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; // اضافه شد
import { getAuth } from "firebase/auth";           // اضافه شد
import { getStorage } from "firebase/storage";     // اضافه شد

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDl09U2t8ypPXfURUg2QA0bQbINdzSYq_o",
  authDomain: "shop-f4a5a.firebaseapp.com",
  projectId: "shop-f4a5a",
  storageBucket: "shop-f4a5a.appspot.com", // firebase storage url اصلاح شد
  messagingSenderId: "541969409294",
  appId: "1:541969409294:web:e893688057dd57cebba35f",
  measurementId: "G-H0YQH3BSH7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Export services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

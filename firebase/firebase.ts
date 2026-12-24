import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCx47g6lvzqLuM-kz8nzAXEiYyoTi_L8pw",
  authDomain: "portfolio-again-review.firebaseapp.com",
  projectId: "portfolio-again-review",
  storageBucket: "portfolio-again-review.firebasestorage.app",
  messagingSenderId: "89418777628",
  appId: "1:89418777628:web:b811d794ae5d847a8acbd9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// database
export const db = getFirestore(app)
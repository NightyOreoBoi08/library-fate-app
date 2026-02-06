import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Replace the following with your app's Firebase project configuration
// You can find this in your Firebase Console -> Project Settings -> General -> Your Apps
const firebaseConfig = {
  apiKey: "AIzaSyDAm2wi519Qf72-naqZ-cgBFBCsqDTQplw",
  authDomain: "library--workimmersion-app.firebaseapp.com",
  databaseURL: "https://library--workimmersion-app-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "library--workimmersion-app",
  storageBucket: "library--workimmersion-app.firebasestorage.app",
  messagingSenderId: "963318942410",
  appId: "1:963318942410:web:680b2555f57c02016bc233",
  measurementId: "G-RFT6HP78GH"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and export it
export const db = getFirestore(app);

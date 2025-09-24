// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBsdFsgmAKilnJ_MiK2JC6NQsVaDZZp-yY",
  authDomain: "travel-planner-2bdc7.firebaseapp.com",
  projectId: "travel-planner-2bdc7",
  storageBucket: "travel-planner-2bdc7.firebasestorage.app",
  messagingSenderId: "183308608179",
  appId: "1:183308608179:web:88de41befbd7299a8d86c6",
  measurementId: "G-S650G49S2R"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
// const analytics = getAnalytics(app);
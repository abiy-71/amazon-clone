import firebase from "firebase/compat/app";
// authentication
import {getAuth} from 'firebase/auth'
import 'firebase/compat/firestore'
import 'firebase/compat/auth'


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCEI_gTiK3oxfWE37AEcqWpSN0oyfvn6M0",
  authDomain: "clone-f3fd3.firebaseapp.com",
  projectId: "clone-f3fd3",
  storageBucket: "clone-f3fd3.firebasestorage.app",
  messagingSenderId: "277923720106",
  appId: "1:277923720106:web:283a89cd96b199662b99d3",
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = app.firestore();

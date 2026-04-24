import Firebase from "firebase/app";
import "firebase/firestore";
import "firebase/auth";

const config = {
  apiKey: "AIzaSyBV7fFaEGQoEk4x0dUBzBuOXyviUWw94s8",
  authDomain: "netflew-c38a0.firebaseapp.com",
  projectId: "netflew-c38a0",
  storageBucket: "netflew-c38a0.appspot.com",
  messagingSenderId: "810949346910",
  appId: "1:810949346910:web:9e684224be5ceb44f656cf",
};

const firebase = Firebase.initializeApp(config);

export { firebase };
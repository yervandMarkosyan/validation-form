import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCC8FI69ciLegIzqvYqQegQ-zuIvsASUc8",
  authDomain: "validation-form-e93a2.firebaseapp.com",
  databaseURL: "https://validation-form-e93a2-default-rtdb.firebaseio.com",
  projectId: "validation-form-e93a2",
  storageBucket: "validation-form-e93a2.firebasestorage.app",
  messagingSenderId: "863198785334",
  appId: "1:863198785334:web:0bc54eabd5fb362e148d97"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };

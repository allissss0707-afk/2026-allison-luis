 // firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDLpxfomlXgBYpsqOWP8RhIy7jTQ-_wN7Q",
  authDomain: "unilocate-990ea.firebaseapp.com",
  projectId: "unilocate-990ea",
  storageBucket: "unilocate-990ea.firebasestorage.app",
  messagingSenderId: "763181096200",
  appId: "1:763181096200:web:5df0c73048bbd779ee60bd",
  measurementId: "G-ETDTJ4LHG7"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);

console.loog("conectado",
    firebaseConfig.projectId
)
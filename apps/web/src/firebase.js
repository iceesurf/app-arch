import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFunctions, connectFunctionsEmulator } from "firebase/functions";

// TODO: Replace with your project's actual Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCbnUYk7lL8zPsPxYGOSVHn_Rg3ESSWnrU",
  authDomain: "app-arch-6c99b.firebaseapp.com",
  projectId: "app-arch-6c99b",
  storageBucket: "app-arch-6c99b.firebasestorage.app",
  messagingSenderId: "889952359187",
  appId: "1:889952359187:web:27675fd48b6aba239a80e6",
  measurementId: "G-Z92BFD8J1G",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const functions = getFunctions(app);

if (window.location.hostname === "localhost") {
  connectAuthEmulator(auth, "http://localhost:9099");
  connectFunctionsEmulator(functions, "localhost", 5001); // Adicionado para o emulador de funções
}

export { app, auth, functions };

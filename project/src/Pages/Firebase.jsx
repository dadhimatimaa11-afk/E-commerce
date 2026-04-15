
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDMgosXIGXRPDDP9T8sIqbURagzvIR7YQQ",
  authDomain: "dadhimati-ayurvedic.firebaseapp.com",
  projectId: "dadhimati-ayurvedic",
  storageBucket: "dadhimati-ayurvedic.firebasestorage.app",
  messagingSenderId: "573974780265",
  appId: "1:573974780265:web:146dc72585fb4281a585f8",
  measurementId: "G-Z628QGRG66"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// ╔══════════════════════════════════════════════════════════╗
// ║  🔥 CONFIGURA TUS CREDENCIALES DE FIREBASE AQUÍ          ║
// ║  1. Ve a https://console.firebase.google.com             ║
// ║  2. Crea un proyecto → Agrega una app web                ║
// ║  3. Copia tu firebaseConfig y pégalo abajo               ║
// ║  4. Habilita Firestore Database en modo producción       ║
// ║  5. Habilita Authentication si deseas login de admins    ║
// ╚══════════════════════════════════════════════════════════╝

import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyBfgCYTp21im0DdXo9ilYJQ6sZtj3CUS5Q",
  authDomain: "king-barbers.firebaseapp.com",
  projectId: "king-barbers",
  storageBucket: "king-barbers.firebasestorage.app",
  messagingSenderId: "651168133002",
  appId: "1:651168133002:web:73d7acbfe9e2b7b02a6273"
}

const app     = initializeApp(firebaseConfig)
export const db      = getFirestore(app)
export const auth    = getAuth(app)
export const storage = getStorage(app)
export default app

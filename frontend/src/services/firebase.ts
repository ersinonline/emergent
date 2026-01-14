import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyBUTqMQPaWvSEYq-kVR198Zgvp_ZZUX3So',
  authDomain: 'superapp-37db4.firebaseapp.com',
  projectId: 'superapp-37db4',
  storageBucket: 'superapp-37db4.appspot.com',
  messagingSenderId: '488411585201',
  appId: '1:488411585201:web:51a3138f763f1842156090',
  measurementId: 'G-SJY3Z4VDPE'
}

export const initializeFirebaseClient = () => {
  if (!getApps().length) {
    initializeApp(firebaseConfig)
  }
}

export const auth = getAuth()
export const db = getFirestore()

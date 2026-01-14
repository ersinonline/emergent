import { initializeApp, getApp, getApps } from 'firebase/app';
import { initializeAuth, getReactNativePersistence, getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: 'AIzaSyBUTqMQPaWvSEYq-kVR198Zgvp_ZZUX3So',
  authDomain: 'superapp-37db4.firebaseapp.com',
  projectId: 'superapp-37db4',
  storageBucket: 'superapp-37db4.appspot.com',
  messagingSenderId: '488411585201',
  appId: '1:488411585201:web:51a3138f763f1842156090',
  measurementId: 'G-SJY3Z4VDPE'
};

let app;
let auth;

try {
  if (getApps().length === 0) {
    console.log("Firebase: Initializing new app instance...");
    app = initializeApp(firebaseConfig);
    console.log("Firebase: Initializing auth with persistence...");
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(ReactNativeAsyncStorage)
    });
  } else {
    console.log("Firebase: Using existing app instance...");
    app = getApp();
    try {
      auth = getAuth(app);
      console.log("Firebase: Retrieved existing auth instance.");
    } catch (e) {
      console.log("Firebase: Auth not found on existing app, initializing...");
      auth = initializeAuth(app, {
        persistence: getReactNativePersistence(ReactNativeAsyncStorage)
      });
    }
  }
} catch (error) {
  console.error("Firebase Initialization Error:", error);
}

export { auth };
export const db = getFirestore(app);

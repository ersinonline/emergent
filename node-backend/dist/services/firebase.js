"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyToken = exports.getFirestore = exports.initializeFirebase = void 0;
const firebase_admin_1 = __importDefault(require("firebase-admin"));
let firebaseInitialized = false;
const initializeFirebase = () => {
    if (firebaseInitialized)
        return;
    try {
        // Initialize with service account (if credentials provided)
        if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) {
            firebase_admin_1.default.initializeApp({
                credential: firebase_admin_1.default.credential.cert({
                    projectId: process.env.FIREBASE_PROJECT_ID,
                    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
                    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
                }),
            });
            firebaseInitialized = true;
            console.log('Firebase Admin initialized successfully');
        }
        else {
            console.warn('Firebase credentials not provided - running in mock mode');
        }
    }
    catch (error) {
        console.error('Failed to initialize Firebase:', error);
    }
};
exports.initializeFirebase = initializeFirebase;
const getFirestore = () => {
    if (!firebaseInitialized) {
        (0, exports.initializeFirebase)();
    }
    return firebase_admin_1.default.firestore();
};
exports.getFirestore = getFirestore;
const verifyToken = async (token) => {
    try {
        if (!firebaseInitialized) {
            // Mock token verification for development
            return {
                uid: 'mock-user-id',
                email: 'mock@example.com',
            };
        }
        return await firebase_admin_1.default.auth().verifyIdToken(token);
    }
    catch (error) {
        console.error('Token verification failed:', error);
        return null;
    }
};
exports.verifyToken = verifyToken;

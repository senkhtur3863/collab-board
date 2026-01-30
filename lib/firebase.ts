import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getDatabase, Database } from 'firebase/database';

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
};

let app: FirebaseApp;
let database: Database | null = null;

// Initialize Firebase only if not already initialized
if (!getApps().length) {
    app = initializeApp(firebaseConfig);
} else {
    app = getApps()[0];
}

// Only initialize database if config is present to avoid fatal error
if (firebaseConfig.databaseURL && firebaseConfig.projectId) {
    try {
        database = getDatabase(app);
    } catch (error) {
        console.error("Failed to initialize Firebase Database:", error);
    }
} else {
    if (typeof window !== 'undefined') {
        console.warn("Firebase Database URL or Project ID is missing. Please check your .env.local file.");
    }
}

export { app, database };


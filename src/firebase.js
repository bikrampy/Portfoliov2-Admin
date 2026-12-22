// Connects to Firebase using the values in .env.local (see .env.example).
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore/lite";

const SETTINGS = {
    VITE_FIREBASE_API_KEY: import.meta.env.VITE_FIREBASE_API_KEY,
    VITE_FIREBASE_AUTH_DOMAIN: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    VITE_FIREBASE_PROJECT_ID: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    VITE_FIREBASE_APP_ID: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Names of the settings that still need a value. While there are any, the app
// shows the setup screen, and `auth` and `db` are null.
export const missingSettings = Object.keys(SETTINGS).filter(
    (name) => !SETTINGS[name],
);

const app =
    missingSettings.length === 0
        ? initializeApp({
              apiKey: SETTINGS.VITE_FIREBASE_API_KEY,
              authDomain: SETTINGS.VITE_FIREBASE_AUTH_DOMAIN,
              projectId: SETTINGS.VITE_FIREBASE_PROJECT_ID,
              appId: SETTINGS.VITE_FIREBASE_APP_ID,
          })
        : null;

export const auth = app && getAuth(app);
export const db = app && getFirestore(app);

// Only decides which screen to show. What stops anyone else from changing the
// content is firestore.rules.
export const isAdmin = (user) =>
    Boolean(user) && user.uid === import.meta.env.VITE_ADMIN_UID;

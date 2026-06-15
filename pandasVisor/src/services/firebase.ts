import { initializeApp } from "firebase/app";
// @ts-ignore
import { initializeAuth, getReactNativePersistence, browserLocalPersistence, indexedDBLocalPersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_API_KEY || "AIzaSyAkkgmOjrJWxCwDzGiIx_0SuP2EJI14ydY",
  authDomain: process.env.EXPO_PUBLIC_AUTH_DOMAIN || "harpiatech-ed3b4.firebaseapp.com",
  projectId: process.env.EXPO_PUBLIC_PROJECT_ID || "harpiatech-ed3b4",
  storageBucket: process.env.EXPO_PUBLIC_STORAGE_BUCKET || "harpiatech-ed3b4.appspot.com",
  messagingSenderId: process.env.EXPO_PUBLIC_MESSAGING_SENDER_ID || "1084416444898",
  appId: process.env.EXPO_PUBLIC_APP_ID || "1:1084416444898:web:0c9e5a7c8e5b1a9c0f2",
  measurementId: process.env.EXPO_PUBLIC_MEASUREMENT_ID || "G-N7D59VG34M"
};

const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: Platform.OS === 'web'
    ? [indexedDBLocalPersistence, browserLocalPersistence]
    : (typeof getReactNativePersistence === 'function' ? getReactNativePersistence(AsyncStorage) : undefined)
});
export const db = getFirestore(app);

export default app;
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported as analyticsSupported } from "firebase/analytics";
import { getMessaging, getToken, isSupported as messagingSupported } from "firebase/messaging";

const firebaseConfig = {
    apiKey: "AIzaSyDSeJe1PnHuqXGZ7oB-Gaxm8oo91u3kn1g",
    authDomain: "nangalbycyle.firebaseapp.com",
    projectId: "nangalbycyle",
    storageBucket: "nangalbycyle.firebasestorage.app",
    messagingSenderId: "1085911828213",
    appId: "1:1085911828213:web:0b60332f04467b503867bc",
    measurementId: "G-JRP8XDHGM8"
};

const app = initializeApp(firebaseConfig);

export const initFirebase = async () => {
    if (typeof window !== "undefined") {
        if (await analyticsSupported()) {
            getAnalytics(app);
        }

        if (await messagingSupported()) {
            return getMessaging(app);
        }
    }
};


export const generateToken = async (messaging) => {
    try {
        const permission = await Notification.requestPermission();

        if (permission === "granted") {
            const token = await getToken(messaging, {
                vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
            });

            console.log("FCM Token:", token);
        } else {
            console.warn("Notification permission denied.");
        }
    } catch (err) {
        console.error("Error getting FCM token", err);
    }
};

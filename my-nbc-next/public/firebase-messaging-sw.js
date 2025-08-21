// public/firebase-messaging-sw.js

importScripts("https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.8.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDSeJe1PnHuqXGZ7oB-Gaxm8oo91u3kn1g",
  authDomain: "nangalbycyle.firebaseapp.com",
  projectId: "nangalbycyle",
  storageBucket: "nangalbycyle.firebasestorage.app",
  messagingSenderId: "1085911828213",
  appId: "1:1085911828213:web:0b60332f04467b503867bc",
  measurementId: "G-JRP8XDHGM8"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("Background message received: ", payload);

  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
    icon: "/icons/icon-192x192.png", // optional
  });
});

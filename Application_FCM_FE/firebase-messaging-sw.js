importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyD88thqY1Dkv58okjYCjJzr823QkwqGbMI",
  authDomain: "social-app-4a20a.firebaseapp.com",
  projectId: "social-app-4a20a",
  storageBucket: "social-app-4a20a.firebasestorage.app",
  messagingSenderId: "797934900259",
  appId: "1:797934900259:web:fe3c260965776466830d96",
  measurementId: "G-8P9DNVZTL3"
});

const messaging = firebase.messaging();

// ✅ Background Notifications
messaging.onBackgroundMessage((payload) => {
  console.log("[SW] Background message:", payload);

  const { data } = payload;
  self.registration.showNotification(
      data?.title || "New Notification",
    {
      body: data?.body || "You have a message",
      icon: "/firebase-logo.png"
    }
  );
});
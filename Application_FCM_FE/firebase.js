const firebaseConfig = {
  apiKey: "AIzaSyD88thqY1Dkv58okjYCjJzr823QkwqGbMI",
  authDomain: "social-app-4a20a.firebaseapp.com",
  projectId: "social-app-4a20a",
  storageBucket: "social-app-4a20a.firebasestorage.app",
  messagingSenderId: "797934900259",
  appId: "1:797934900259:web:fe3c260965776466830d96",
  measurementId: "G-8P9DNVZTL3"
};

// BJ7LTuKPvXd3L_FZij4TbfHYrkY7qDRONKfKyU4a0e3RpgD_MCJsqwsWsfIwW5jVbwHXskL_kkcFY-Szd9t_snk


firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

export { messaging };


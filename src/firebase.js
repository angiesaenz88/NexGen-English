// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyCOqyIyhCOxJuP3dkWmFYGig6k6p6qnvqU',
  authDomain: 'nextgenenglish-pwa.firebaseapp.com',
  projectId: 'nextgenenglish-pwa',
  storageBucket: 'nextgenenglish-pwa.firebasestorage.app',
  messagingSenderId: '605434625278',
  appId: '1:605434625278:web:5ceb5558c90cc1a38879af',
  measurementId: 'G-TY9QV21GX8',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

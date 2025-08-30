// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { getFirestore, collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID // optional
};

const app = initializeApp(firebaseConfig);

// services
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);

// Auth helpers
export const loginWithGoogle = () => signInWithPopup(auth, provider);
export const logout = () => signOut(auth);

// Firestore helpers for chat rooms
export const sendMessage = async (roomId, text, user) => {
  if (!text.trim()) return;
  await addDoc(collection(db, "rooms", roomId, "messages"), {
    text,
    uid: user.uid,
    name: user.displayName,
    photo: user.photoURL || null,
    createdAt: serverTimestamp()
  });
};

export const subscribeToMessages = (roomId, callback) => {
  const q = query(
    collection(db, "rooms", roomId, "messages"),
    orderBy("createdAt")
  );
  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  });
};






// // src/firebase.js
// import { initializeApp } from "firebase/app";
// import { 
//   getAuth, 
//   GoogleAuthProvider, 
//   signInWithPopup, 
//   signOut 
// } from "firebase/auth";
// import { 
//   getFirestore, 
//   collection, 
//   addDoc, 
//   query, 
//   orderBy, 
//   onSnapshot, 
//   serverTimestamp 
// } from "firebase/firestore";

// // ----- FIREBASE CONFIG -----
// const firebaseConfig = {
//   apiKey: "AIzaSyC4twJNpe4boG50CHqY7mrbEIvTVlzp60U",
//   authDomain: "fir-chat-e2092.firebaseapp.com",
//   projectId: "fir-chat-e2092",
//   storageBucket: "fir-chat-e2092.firebasestorage.app",
//   messagingSenderId: "934448221573",
//   appId: "1:934448221573:web:78318ccf57b45e304548ec",
//   measurementId: "G-S25JEGTD55"
// };
// // ----------------------------

// const app = initializeApp(firebaseConfig);

// // services
// export const auth = getAuth(app);
// export const provider = new GoogleAuthProvider();
// export const db = getFirestore(app);

// // Auth helpers
// export const loginWithGoogle = () => signInWithPopup(auth, provider);
// export const logout = () => signOut(auth);

// // Firestore helpers for chat rooms
// export const sendMessage = async (roomId, text, user) => {
//   if (!text.trim()) return;
//   await addDoc(collection(db, "rooms", roomId, "messages"), {
//     text,
//     uid: user.uid,
//     name: user.displayName,
//     photo: user.photoURL || null,
//     createdAt: serverTimestamp()
//   });
// };

// export const subscribeToMessages = (roomId, callback) => {
//   const q = query(
//     collection(db, "rooms", roomId, "messages"),
//     orderBy("createdAt")
//   );
//   return onSnapshot(q, (snapshot) => {
//     callback(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
//   });
// };








// ===============================
// FIREBASE
// ===============================

const firebaseConfig = {

  apiKey: "AIzaSyAfXn2gpr3JehlsolDEVbeuS93lUM52qrs",

  authDomain: "vireonos.firebaseapp.com",

  databaseURL: "https://vireonos-default-rtdb.europe-west1.firebasedatabase.app",

  projectId: "vireonos",

  storageBucket: "vireonos.firebasestorage.app",

  messagingSenderId: "143147337324",

  appId: "1:143147337324:web:ba0ffbaf0817697c497a49"

};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();

const db = firebase.database();

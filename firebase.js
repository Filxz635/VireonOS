// ===============================
// FIREBASE
// ===============================

const firebaseConfig = {

  apiKey: "TU_API_KEY",

  authDomain: "TU_AUTH_DOMAIN",

  databaseURL: "TU_DATABASE_URL",

  projectId: "TU_PROJECT_ID",

  storageBucket: "TU_STORAGE_BUCKET",

  messagingSenderId: "TU_SENDER_ID",

  appId: "TU_APP_ID"

};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();

const db = firebase.database();

// OPSIONAL: isi konfigurasi Firebase milik Anda untuk sinkronisasi online.
// Ambil dari Firebase Console > Project settings > Your apps > Web app.
// Jangan pernah menaruh private key/service account di aplikasi browser.
export const firebaseConfig = {
  apiKey: "ISI_API_KEY",
  authDomain: "ISI_PROJECT.firebaseapp.com",
  projectId: "ISI_PROJECT",
  storageBucket: "ISI_PROJECT.appspot.com",
  messagingSenderId: "ISI_SENDER_ID",
  appId: "ISI_APP_ID"
};
export const firebaseEnabled = !Object.values(firebaseConfig).some(v => String(v).startsWith("ISI_"));
// OPSIONAL: isi konfigurasi Firebase milik Anda untuk sinkronisasi online.
// Ambil dari Firebase Console > Project settings > Your apps > Web app.
// Jangan pernah menaruh private key/service account di aplikasi browser.
export const firebaseConfig = {
  apiKey: "AIzaSyA11Ht_4tpER_VCu4CZ1pdLkxLL7-uWL18",
  authDomain: "jasadekat-5600f.firebaseapp.com",
  projectId: "jasadekat-5600f",
  storageBucket: "jasadekat-5600f.firebasestorage.app",
  messagingSenderId: "21065842577",
  appId: "1:21065842577:web:3c1562d67fc3463f82a430"
};

export const firebaseEnabled = true;
export const firebas vgeEnabled = !Object.values(firebaseConfig).some(v => String(v).startsWith("ISI_"));

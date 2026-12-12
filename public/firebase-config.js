// Firebase web config for live sync (GitHub Pages build). These values are public by design —
// access is controlled by the rules in database.rules.json.
// Set this to null to use the bundled Node server instead (npm start).
window.DUO_FIREBASE = {
  apiKey: 'AIzaSyCJfQTgbg1XjT4ZFMXs1UcQ_6dtQzSvDAM',
  authDomain: 'couplemissions.firebaseapp.com',
  databaseURL: 'https://couplemissions-default-rtdb.firebaseio.com',
  projectId: 'couplemissions',
  storageBucket: 'couplemissions.firebasestorage.app',
  messagingSenderId: '900286528360',
  appId: '1:900286528360:web:7df12a940e737163c074dd',
};

// Closed-app notifications: the push worker's URL (push-worker/, Cloudflare) and its public VAPID key.
// Leave url empty to turn notifications off.
window.DUO_PUSH = {
  url: 'https://duo-push.m-gamboa-dev-20c.workers.dev',
  vapidPublicKey: 'BA24UPpPd0FDx81nJ7zvhAilu0SEJOw0ntVUNcMhzIBW40mYoaDX83Ts9WEmEE4GRbWUdjRP0g35vFZO9J6VLjc',
};

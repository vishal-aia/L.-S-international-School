import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import fs from 'fs';

const config = JSON.parse(fs.readFileSync('./firebase-applet-config.json', 'utf8'));
const app = initializeApp(config);
const auth = getAuth(app);

signInAnonymously(auth).then(cred => {
  console.log('Anonymous sign in successful:', cred.user.uid);
  process.exit(0);
}).catch(err => {
  console.error('Anonymous sign in failed:', err);
  process.exit(1);
});

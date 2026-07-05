import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import fs from 'fs';

const config = JSON.parse(fs.readFileSync('./firebase-applet-config.json', 'utf8'));

const firebaseConfig = {
  projectId: config.projectId,
  appId: config.appId,
  apiKey: config.apiKey,
  authDomain: config.authDomain,
  storageBucket: config.storageBucket,
  messagingSenderId: config.messagingSenderId,
  measurementId: config.measurementId
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app, config.firestoreDatabaseId);

async function run() {
  try {
    const userCred = await createUserWithEmailAndPassword(auth, 'admin@lsinternational.edu', 'Admin@123');
    console.log('User created:', userCred.user.uid);
    await setDoc(doc(db, 'admins', userCred.user.uid), {
      createdAt: new Date().toISOString(),
      role: 'admin',
      email: 'admin@lsinternational.edu'
    });
    console.log('Admin document created!');
    process.exit(0);
  } catch (error) {
    if (error.code === 'auth/email-already-in-use') {
       console.log('User already exists. Attempting sign in...');
       const userCred2 = await signInWithEmailAndPassword(auth, 'admin@lsinternational.edu', 'Admin@123');
       await setDoc(doc(db, 'admins', userCred2.user.uid), {
         createdAt: new Date().toISOString(),
         role: 'admin',
         email: 'admin@lsinternational.edu'
       });
       console.log('Admin document recreated!');
       process.exit(0);
    }
    console.error('Error:', error);
    process.exit(1);
  }
}
run();

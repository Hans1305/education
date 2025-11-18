'use client';

import {app} from '@/firebase/config';
import {Auth, getAuth} from 'firebase/auth';
import {Firestore, getFirestore} from 'firebase/firestore';
import {createContext, useContext}
from 'react';
import {FirebaseProvider} from './provider';

// This is a side effect that will initialize Firebase on the client.
// It's not a problem to run it every time, as it will only initialize once.
const auth = getAuth(app);
const firestore = getFirestore(app);

export function FirebaseClientProvider({children}: {
  children: React.ReactNode;
}) {
  return (
    <FirebaseProvider app={app} auth={auth} firestore={firestore}>
      {children}
    </FirebaseProvider>
  );
}

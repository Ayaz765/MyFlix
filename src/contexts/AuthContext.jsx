
import React, { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { onAuthStateChanged, signOut, signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { getAuthErrorMessage } from "../utils/authErrors";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const uDocRef = doc(db, "users", user.uid);
          const snap = await getDoc(uDocRef);
          if (snap.exists()) {
            setCurrentUser({ uid: user.uid, email: user.email, ...snap.data() });
          } else {
            setCurrentUser({ uid: user.uid, email: user.email });
          }
        } catch (err) {
          // If reading user doc fails, still set basic user
          setCurrentUser({ uid: user.uid, email: user.email });
        }
      } else {
        setCurrentUser(null);
      }
      setLoading(false);
    });

    return unsub;
  }, []);

  const logout = () => signOut(auth);

  async function signin(email, password) {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return { error: null };
    } catch (err) {
      console.error('signin error', err);
      return { error: getAuthErrorMessage(err.code) };
    }
  }

  async function signup(email, password, displayName) {
    try {
      const uc = await createUserWithEmailAndPassword(auth, email, password);
      if (displayName) await updateProfile(uc.user, { displayName });
      return { error: null };
    } catch (err) {
      console.error('signup error', err);
      return { error: getAuthErrorMessage(err.code) };
    }
  }

  const value = { currentUser, logout, signin, signup };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

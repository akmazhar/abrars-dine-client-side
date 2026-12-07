import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";

import { createContext, useCallback, useEffect, useState } from "react";
import PropTypes from "prop-types";

import { auth } from "../firebase/firebase.config";

export const AuthContext = createContext(null);

// Google Authentication Provider
const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: "select_account",
});

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Register User with Email and Password
  const createUser = useCallback((email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  }, []);

  // Login with Email and Password
  const signInUser = useCallback((email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  }, []);

  // Login with Google
  const signInWithGoogle = useCallback(() => {
    return signInWithPopup(auth, googleProvider);
  }, []);

  // Logout User
  const logOut = useCallback(() => {
    return signOut(auth);
  }, []);

  // Firebase Authentication Observer
  useEffect(() => {
    let isMounted = true;

    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        if (isMounted) {
          setUser(currentUser);
          setLoading(false);
        }
      },
      (error) => {
        console.error("Firebase Authentication Error:", error);

        if (isMounted) {
          setUser(null);
          setLoading(false);
        }
      },
    );

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  // Authentication Context Information
  const authInfo = {
    user,
    loading,
    createUser,
    signInUser,
    signInWithGoogle,
    logOut,
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AuthProvider;

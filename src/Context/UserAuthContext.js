import { createContext, useContext, useEffect, useState } from "react";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup,
} from "firebase/auth";
// import {FacebookAuthProvider,GoogleAuthProvider} from 'firebase/auth';

import { auth, db } from "../config/firebase-config";

import { child, get, ref, set } from "firebase/database";
// import { uid } from "uid";

const userAuthContext = createContext();

export function UserAuthContextProvider({ children }) {
  const [user, setUser] = useState({});
  // const uuid = uid();


  // LOGIN WITH EMAIL AND PASWORD

async function logIn(email, password) {
  const snapshot = await get(child(ref(db), "/users"));

  if (snapshot.exists()) {
    const userAuth = Object.values(snapshot.val()).filter(
      (item) => item.email === email && item.isAdmin === false
    );

    if (userAuth[0]) {
      // ✅ RETURN so Login.js gets the UserCredential
      return signInWithEmailAndPassword(auth, email, password);
    } else {
      throw new Error("Please sign in with a User Account.");
    }
  } else {
    throw new Error("No users found in database.");
  }
}



  //Signup

  function signUp(email, password, fullname, username) {
    return createUserWithEmailAndPassword(auth, email, password).then(() => {
      set(ref(db, `users/${username}`), {
        email,
        fullname,
        username,
        password,
        isAdmin: false,
      });
    });
  }


  //LOGOUT 
  function logOut() {
    return signOut(auth);
  }


  //GOOGLE AUTHENTICATION

  function googleSignIn() {
    const googleAuthProvider = new GoogleAuthProvider();
    signInWithPopup(auth, googleAuthProvider).then((res) => {
      return res
    })

      .catch((er) => {
        return er;
      });
  }


  //FACEBOOK AUTHENTICATION

  function facebookSignIn() {
    const facebookAuthProvider = new FacebookAuthProvider();
    signInWithPopup(auth, facebookAuthProvider).then((res) => {
      return res
    })

      .catch((er) => {
        return er;
      });
  }



  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentuser) => {
      setUser(currentuser);
    });

    return () => {
      unsubscribe();
    };
  }, []);



  const value = {
    user,
    setUser,
    logIn, 
    signUp, 
    logOut,
    googleSignIn,
    facebookSignIn, 
}
  return (
    <userAuthContext.Provider
      value={value}
    >
      {children}
    </userAuthContext.Provider>
  );
}

export function useUserAuth() {
  return useContext(userAuthContext);
}
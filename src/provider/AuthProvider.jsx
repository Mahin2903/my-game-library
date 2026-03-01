import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import React, { createContext, useEffect, useState } from "react";
import app from "../assets/component/Firebase/Firebase.init";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();
const auth = getAuth(app);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [loading, setLoading] = useState(true);



  const CreateUser = (email, password) => {
          setLoading(true);

    return createUserWithEmailAndPassword(auth, email, password);
  };
  const LogOut = () => {
    return signOut(auth);
  };
  const Login = (email, password) => {
          setLoading(true);

    return signInWithEmailAndPassword(auth, email, password);
  };
  const updateUser = (updateData) =>{
    return updateProfile(auth.currentUser, updateData)
  }

  useEffect(() => {
    const CUser = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => {
      CUser();
    };
  }, []);

  const authData = {
    user,
    setUser,
    CreateUser,
    LogOut,
    Login,
    loading,
    setLoading,
    updateUser,
  };
  return <AuthContext value={authData}>{children}</AuthContext>;
};

export default AuthProvider;

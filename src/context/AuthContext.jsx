import { jwtDecode } from "jwt-decode";
import { createContext, useEffect, useState } from "react";
import React from 'react';


export const AuthContext = createContext(null);

export default function AuthContextProvider(props) {
  console.log(props)
  const [loginData, setLoginData] = useState(null);

  const saveLoginData = () => {
    let encodedData = localStorage.getItem("token");
    let decocodedData = jwtDecode(encodedData);
    setLoginData(decocodedData);
  };

  useEffect(() => {
    if (localStorage.getItem("token")) {
      saveLoginData();
    }
  }, []);

  const value = { saveLoginData, loginData };

  return (
    <AuthContext.Provider value={value}>{props.children}</AuthContext.Provider>
    
  );
}

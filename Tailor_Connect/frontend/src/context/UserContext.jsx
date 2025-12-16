import React, { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [storedUser, setStoredUser] = useState(null); // FIX: Defined state

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (user) {
      setStoredUser(JSON.parse(user)); // Save user object
      setIsLoggedIn(true);
    } else {
      setStoredUser(null);
      setIsLoggedIn(false);
    }
  }, []);

  return (
    <UserContext.Provider value={{ isLoggedIn, setIsLoggedIn, storedUser }}>
      {children}
    </UserContext.Provider>
  );
}

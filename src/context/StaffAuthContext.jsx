"use client";

import { createContext, useContext, useState, useEffect } from 'react';

const StaffAuthContext = createContext();

export function StaffAuthProvider({ children }) {
  const [isStaff, setIsStaff] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('yufc_staff') === 'true') {
      setIsStaff(true);
    }
  }, []);

  const login = (username, password) => {
    if (
      username === process.env.NEXT_PUBLIC_STAFF_USERNAME &&
      password === process.env.NEXT_PUBLIC_STAFF_PASSWORD
    ) {
      setIsStaff(true);
      sessionStorage.setItem('yufc_staff', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsStaff(false);
    sessionStorage.removeItem('yufc_staff');
  };

  return (
    <StaffAuthContext.Provider value={{ isStaff, login, logout }}>
      {children}
    </StaffAuthContext.Provider>
  );
}

export const useStaff = () => useContext(StaffAuthContext);

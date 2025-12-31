import React, { createContext, useState } from 'react';
import { mockStudents } from '../data/mockData';

export const UserContext = createContext();

  
export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  const login = (userId) => {
    // Assuming mockStudents is imported or fetched
    const user = mockStudents[userId];
    if (user) {
      setCurrentUser(user);
    } else {
      alert('Invalid user ID');
    }
  };

  const logout = () => {
    setCurrentUser(null);
  };

 
  return (
    <UserContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};
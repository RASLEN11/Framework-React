// context/UserContext.js
import { createContext, useContext, useState } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      // Ensure user_id is available for database operations
      return {
        ...userData,
        id: userData.id || userData.user_id, // Support both id and user_id
        user_id: userData.user_id || userData.id // Ensure user_id exists
      };
    }
    return null;
  });

  const login = (userData) => {
    const userWithIds = {
      ...userData,
      id: userData.id || userData.user_id,
      user_id: userData.user_id || userData.id
    };
    setUser(userWithIds);
    localStorage.setItem('user', JSON.stringify(userWithIds));
  };

  const signup = (userData) => {
    const userWithIds = {
      ...userData,
      id: userData.id || userData.user_id,
      user_id: userData.user_id || userData.id
    };
    setUser(userWithIds);
    localStorage.setItem('user', JSON.stringify(userWithIds));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <UserContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </UserContext.Provider>
  );
}

// Custom hook to access User Context
export const useUser = () => useContext(UserContext);
import React, { createContext, useState, useContext } from "react";

// Création du contexte utilisateur
const UserContext = createContext();

// Hook personnalisé pour utiliser le contexte
export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser doit être utilisé dans un UserProvider");
  }
  return context;
}

// Provider du contexte
export function UserProvider({ children }) {
  const [user, setUser] = useState({ 
    name: "Alice", 
    connected: true,
    email: "alice@example.com",
    avatar: "👩‍💼"
  });

  // Fonction pour changer le statut de connexion
  const toggleConnection = () => {
    setUser(prev => ({ 
      ...prev, 
      connected: !prev.connected 
    }));
  };

  // Fonction pour mettre à jour le nom
  const updateUserName = (newName) => {
    setUser(prev => ({ ...prev, name: newName }));
  };

  const value = {
    user,
    toggleConnection,
    updateUserName
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export default UserContext;
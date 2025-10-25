import React, { useState, useEffect } from 'react';
import './UserList.css'; // Fichier CSS optionnel pour le style

function UserList() {
  // États pour gérer les données, le chargement et les erreurs
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fonction asynchrone pour récupérer les données
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        // Vérifier si la réponse est OK
        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        setUsers(data);
        
      } catch (err) {
        setError(err.message);
        console.error('Erreur lors du chargement:', err);
      } finally {
        setLoading(false);
      }
    };

    // Appeler la fonction
    fetchUsers();
  }, []); // Tableau de dépendances vide = exécution unique au montage

  // Affichage pendant le chargement
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Chargement des utilisateurs...</p>
      </div>
    );
  }

  // Affichage en cas d'erreur
  if (error) {
    return (
      <div className="error-container">
        <h3>❌ Erreur de chargement</h3>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Réessayer
        </button>
      </div>
    );
  }

  // Affichage des données
  return (
    <div className="user-list-container">
      <h2>📋 Liste des Utilisateurs</h2>
      <p className="user-count">
        {users.length} utilisateur{users.length > 1 ? 's' : ''} trouvé{users.length > 1 ? 's' : ''}
      </p>
      
      <div className="users-grid">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <p className="user-email">📧 {user.email}</p>
            <p className="user-phone">📞 {user.phone}</p>
            <p className="user-website">🌐 {user.website}</p>
            <div className="user-address">
              <p>🏠 {user.address.street}, {user.address.city}</p>
              <p>🏢 {user.company.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
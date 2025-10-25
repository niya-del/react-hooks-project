import React, { useState } from "react";
import { useUser } from "../contexte/usercontext.jsx";

function UserProfile() {
  const { user, toggleConnection, updateUserName } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(user.name);

  const handleSaveName = () => {
    if (newName.trim()) {
      updateUserName(newName);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setNewName(user.name);
    setIsEditing(false);
  };

  return (
    <div className="user-profile">
      <div className="profile-header">
        <div className="avatar">{user.avatar}</div>
        <div className="profile-info">
          {isEditing ? (
            <div className="edit-form">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="name-input"
                placeholder="Entrez votre nom"
              />
              <div className="edit-actions">
                <button onClick={handleSaveName} className="btn btn-primary">
                  ✓
                </button>
                <button onClick={handleCancel} className="btn btn-secondary">
                  ✗
                </button>
              </div>
            </div>
          ) : (
            <>
              <h2>{user.name}</h2>
              <button 
                onClick={() => setIsEditing(true)}
                className="btn btn-edit"
              >
                ✏️
              </button>
            </>
          )}
        </div>
      </div>

      <div className="profile-details">
        <p className="user-email">📧 {user.email}</p>
        <div className="status">
          <span className={`status-indicator ${user.connected ? 'connected' : 'disconnected'}`}>
            {user.connected ? '🟢' : '🔴'}
          </span>
          <span>Statut : {user.connected ? 'Connecté' : 'Déconnecté'}</span>
        </div>
      </div>

      <button 
        onClick={toggleConnection}
        className={`btn ${user.connected ? 'btn-warning' : 'btn-success'}`}
      >
        {user.connected ? 'Se déconnecter' : 'Se connecter'}
      </button>
    </div>
  );
}

export default UserProfile;
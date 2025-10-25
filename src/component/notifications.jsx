import React, { useState, useEffect } from "react";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Simuler le chargement des notifications
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        // Simulation de données
        const mockNotifications = [
          {
            id: 1,
            message: "🎉 Bienvenue dans l'application !",
            timestamp: new Date(),
            type: "welcome",
            read: false
          },
          {
            id: 2,
            message: "📩 Nouveau message reçu de Jean",
            timestamp: new Date(Date.now() - 300000), // 5 minutes ago
            type: "message",
            read: false
          },
          {
            id: 3,
            message: "🔄 Mise à jour disponible (v2.1.0)",
            timestamp: new Date(Date.now() - 3600000), // 1 hour ago
            type: "system",
            read: false
          },
          {
            id: 4,
            message: "📅 Réunion à 15:00 aujourd'hui",
            timestamp: new Date(Date.now() - 86400000), // 1 day ago
            type: "reminder",
            read: true
          }
        ];
        
        setNotifications(mockNotifications);
        setLoading(false);
      } catch (err) {
        setError("Erreur lors du chargement des notifications");
        setLoading(false);
      }
    }, 2000);

    // Nettoyage
    return () => clearTimeout(timer);
  }, []);

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'welcome': return '🎉';
      case 'message': return '📩';
      case 'system': return '🔄';
      case 'reminder': return '📅';
      default: return '🔔';
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days > 0) return `Il y a ${days} jour${days > 1 ? 's' : ''}`;
    if (hours > 0) return `Il y a ${hours} heure${hours > 1 ? 's' : ''}`;
    if (minutes > 0) return `Il y a ${minutes} minute${minutes > 1 ? 's' : ''}`;
    return "À l'instant";
  };

  if (loading) {
    return (
      <div className="notifications-loading">
        <div className="spinner"></div>
        <p>Chargement des notifications...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="notifications-error">
        <p>❌ {error}</p>
      </div>
    );
  }

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="notifications">
      <div className="notifications-header">
        <h3>🔔 Notifications ({unreadCount} non lues)</h3>
        {unreadCount > 0 && (
          <button onClick={markAllAsRead} className="btn btn-primary">
            Tout marquer comme lu
          </button>
        )}
      </div>

      <div className="notifications-list">
        {notifications.length === 0 ? (
          <p className="no-notifications">Aucune notification</p>
        ) : (
          notifications.map(notification => (
            <div
              key={notification.id}
              className={`notification-item ${notification.read ? 'read' : 'unread'}`}
            >
              <div className="notification-icon">
                {getNotificationIcon(notification.type)}
              </div>
              <div className="notification-content">
                <p className="notification-message">
                  {notification.message}
                </p>
                <span className="notification-time">
                  {formatTime(notification.timestamp)}
                </span>
              </div>
              {!notification.read && (
                <button
                  onClick={() => markAsRead(notification.id)}
                  className="btn-mark-read"
                  title="Marquer comme lu"
                >
                  ●
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Notifications;
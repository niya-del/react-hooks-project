import React, { useState, useEffect } from "react";
import { useUser } from "../contexte/usercontext.jsx";

function NotificationCounter() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);
  const { user } = useUser();

  // Effet pour enregistrer l'historique des lectures
  useEffect(() => {
    if (count > 0) {
      const newEntry = {
        timestamp: new Date(),
        count: count,
        action: 'manual'
      };
      setHistory(prev => [newEntry, ...prev.slice(0, 9)]); // Garder seulement les 10 derniers
    }
  }, [count]);

  const increment = () => {
    setCount(prev => prev + 1);
  };

  const decrement = () => {
    setCount(prev => Math.max(0, prev - 1));
  };

  const reset = () => {
    if (count > 0) {
      setHistory(prev => [
        {
          timestamp: new Date(),
          count: count,
          action: 'reset'
        },
        ...prev
      ]);
    }
    setCount(0);
  };

  const formatHistoryTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString();
  };

  return (
    <div className="notification-counter">
      <div className="counter-header">
        <h3>📊 Statistiques de Lecture</h3>
        <p className="user-status">
          {user.connected ? '🟢 En ligne' : '🔴 Hors ligne'}
        </p>
      </div>

      <div className="counter-display">
        <div className="count-badge">
          <span className="count-number">{count}</span>
          <span className="count-label">notifications lues</span>
        </div>
      </div>

      <div className="counter-controls">
        <button onClick={increment} className="btn btn-success">
          +1 Lecture
        </button>
        <button onClick={decrement} className="btn btn-warning">
          -1 Lecture
        </button>
        <button onClick={reset} className="btn btn-danger">
          Réinitialiser
        </button>
      </div>

      {history.length > 0 && (
        <div className="counter-history">
          <h4>Historique des actions</h4>
          <div className="history-list">
            {history.map((entry, index) => (
              <div key={index} className="history-item">
                <span className="history-time">
                  {formatHistoryTime(entry.timestamp)}
                </span>
                <span className="history-action">
                  {entry.action === 'reset' 
                    ? `✅ Réinitialisation (${entry.count} → 0)`
                    : `📖 ${entry.count} notification(s) lue(s)`
                  }
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="counter-stats">
        <p>
          <strong>Moyenne :</strong> {history.length > 0 
            ? (history.reduce((sum, entry) => entry.action === 'manual' ? sum + entry.count : sum, 0) / 
               Math.max(1, history.filter(entry => entry.action === 'manual').length)).toFixed(1)
            : 0} lectures/action
        </p>
      </div>
    </div>
  );
}

export default NotificationCounter;
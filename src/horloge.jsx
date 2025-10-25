import React, { useState, useEffect } from 'react';

function Time() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Fonction de nettoyage
    return () => clearInterval(timerId);
  }, []); // Tableau de dépendances vide = exécution une seule fois

  return (
    <div>
      <h2>Horloge en Temps Réel</h2>
      <p>Heure actuelle : {time.toLocaleTimeString()}</p>
      <p>Date : {time.toLocaleDateString()}</p>
    </div>
  );
}

export default Time;
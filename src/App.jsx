import React from "react";
import { UserProvider } from "./contexte/usercontext.jsx";
import UserProfile from "./component/userprofil.jsx";
import Notifications from "./component/notifications.jsx";
import NotificationCounter from "./component/notificationcounter.jsx";
import "./App.css";

function App() {
  return (
    <UserProvider>
      <div className="app">
        <header className="app-header">
          <h1>🚀 Mon Application React</h1>
          <p>Gestion de profil et notifications avec React Hooks</p>
        </header>

        <main className="app-main">
          <section className="app-section">
            <UserProfile />
          </section>

          <section className="app-section">
            <Notifications />
          </section>

          <section className="app-section">
            <NotificationCounter />
          </section>
        </main>

        <footer className="app-footer">
          <p>
            <strong>Hooks utilisés :</strong>
            <span className="hook-tag">useState</span>
            <span className="hook-tag">useEffect</span>
            <span className="hook-tag">useContext</span>
          </p>
        </footer>
      </div>
    </UserProvider>
  );
}

export default App;

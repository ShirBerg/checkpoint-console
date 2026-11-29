import { useState } from 'react'
import styles from "./App.module.css";

import { useApp } from "./context/AppContext";
import LoginPanel from "./components/LoginPanel/LoginPanel";
import TopBar from "./components/TopBar/TopBar";
import StatusCard from "./components/StatusCard/StatusCard";
import CommsPanel from "./components/CommsPanel/CommsPanel";

function App() {
  const { token, theme } = useApp();
  return (
    <div className={styles.shell} data-theme={theme}>
      <TopBar />
      <main className={styles.main}>
        {!token ? (
          <LoginPanel />
        ) : (
          <div className={styles.dashboardGrid}>
            <StatusCard />
            <CommsPanel />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

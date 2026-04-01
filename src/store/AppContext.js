import React, { createContext, useState, useEffect } from 'react';
import { initDatabase, saveLog } from '../services/database/sqlite';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentChild, setCurrentChild] = useState(null);
  const [isOffline, setIsOffline] = useState(false);
  const [sosAlerts, setSosAlerts] = useState([]);
  const [dbReady, setDbReady] = useState(false);

  useEffect(() => {
    setupDatabase();
  }, []);

  const setupDatabase = async () => {
    try {
      await initDatabase();
      setDbReady(true);
      console.log('Database ready');
    } catch (error) {
      console.error('Database setup failed:', error);
    }
  };

  const sendSOS = async (childId, reason) => {
    try {
      // Save to local SQLite
      await saveLog(childId, 'SOS', reason, 5);
      
      // Store alert locally
      const alert = {
        id: Date.now().toString(),
        childId,
        reason,
        timestamp: new Date().toISOString(),
        status: 'active'
      };
      
      setSosAlerts(prev => [alert, ...prev]);
      console.log('SOS sent:', alert);
      return alert;
    } catch (error) {
      console.error('SOS error:', error);
      throw error;
    }
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      setCurrentUser,
      currentChild,
      setCurrentChild,
      isOffline,
      setIsOffline,
      sosAlerts,
      setSosAlerts,
      sendSOS,
      dbReady
    }}>
      {children}
    </AppContext.Provider>
  );
};
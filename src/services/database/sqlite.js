import * as SQLite from 'expo-sqlite';

// Correct way to open database in expo-sqlite
const db = SQLite.openDatabaseSync('vaani.db');

export const initDatabase = () => {
  try {
    db.execAsync(`
      CREATE TABLE IF NOT EXISTS child_profiles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        age INTEGER,
        avatar TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
      
      CREATE TABLE IF NOT EXISTS symbols (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        category TEXT NOT NULL,
        label TEXT NOT NULL,
        image_url TEXT,
        audio_url TEXT
      );
      
      CREATE TABLE IF NOT EXISTS logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        child_id INTEGER,
        type TEXT NOT NULL,
        description TEXT,
        severity INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (child_id) REFERENCES child_profiles (id)
      );
      
      CREATE TABLE IF NOT EXISTS sos_alerts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        child_id INTEGER,
        status TEXT DEFAULT 'active',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        resolved_at DATETIME,
        FOREIGN KEY (child_id) REFERENCES child_profiles (id)
      );
    `);
    return Promise.resolve();
  } catch (error) {
    return Promise.reject(error);
  }
};

export const saveChildProfile = async (name, age, avatar) => {
  try {
    const result = await db.runAsync(
      'INSERT INTO child_profiles (name, age, avatar) VALUES (?, ?, ?)',
      [name, age, avatar]
    );
    return result;
  } catch (error) {
    throw error;
  }
};

export const getChildProfile = async (id) => {
  try {
    const result = await db.getFirstAsync(
      'SELECT * FROM child_profiles WHERE id = ?',
      [id]
    );
    return result;
  } catch (error) {
    throw error;
  }
};

export const saveLog = async (childId, type, description, severity = null) => {
  try {
    const result = await db.runAsync(
      'INSERT INTO logs (child_id, type, description, severity) VALUES (?, ?, ?, ?)',
      [childId, type, description, severity]
    );
    return result;
  } catch (error) {
    throw error;
  }
};

export const getLogs = async (childId) => {
  try {
    const result = await db.getAllAsync(
      'SELECT * FROM logs WHERE child_id = ? ORDER BY created_at DESC',
      [childId]
    );
    return result;
  } catch (error) {
    throw error;
  }
};

export default db;
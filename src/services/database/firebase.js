import { initializeApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  updateDoc, 
  doc,
  getDocs,
  where
} from 'firebase/firestore';

// ✅ PASTE YOUR FIREBASE CONFIG HERE (replace the placeholder)
const firebaseConfig = {
  apiKey: "AIzaSyA42szuMv9dII-xWzdvzSZMObOgvRke1Tw",
  authDomain: "vaaniapp-5054b.firebaseapp.com",
  projectId: "vaaniapp-5054b",
  storageBucket: "vaaniapp-5054b.firebasestorage.app",
  messagingSenderId: "530746185921",
  appId: "1:530746185921:web:55d329e46877b3aef7dc40",
  measurementId: "G-CWHVLVKYCY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Collection references
const SOS_COLLECTION = 'sos_alerts';
const PROFILES_COLLECTION = 'child_profiles';
const LOGS_COLLECTION = 'logs';

// SOS Alert Functions
export const sendSOSAlert = async (childId, childName, reason = 'Need help') => {
  try {
    const alertRef = await addDoc(collection(db, SOS_COLLECTION), {
      childId: childId.toString(),
      childName,
      reason,
      timestamp: new Date().toISOString(),
      status: 'active',
      resolved: false,
      location: null,
      createdAt: Date.now()
    });
    console.log('SOS Alert sent with ID:', alertRef.id);
    return alertRef.id;
  } catch (error) {
    console.error('Error sending SOS alert:', error);
    throw error;
  }
};

export const listenForActiveAlerts = (callback) => {
  const q = query(
    collection(db, SOS_COLLECTION), 
    where('status', '==', 'active'),
    orderBy('timestamp', 'desc')
  );
  
  return onSnapshot(q, (snapshot) => {
    const alerts = [];
    snapshot.forEach(doc => {
      alerts.push({ id: doc.id, ...doc.data() });
    });
    callback(alerts);
  });
};

export const listenForAllAlerts = (callback) => {
  const q = query(
    collection(db, SOS_COLLECTION), 
    orderBy('timestamp', 'desc')
  );
  
  return onSnapshot(q, (snapshot) => {
    const alerts = [];
    snapshot.forEach(doc => {
      alerts.push({ id: doc.id, ...doc.data() });
    });
    callback(alerts);
  });
};

export const resolveAlert = async (alertId) => {
  try {
    const alertRef = doc(db, SOS_COLLECTION, alertId);
    await updateDoc(alertRef, {
      resolved: true,
      resolvedAt: new Date().toISOString(),
      status: 'resolved'
    });
    console.log('Alert resolved:', alertId);
  } catch (error) {
    console.error('Error resolving alert:', error);
    throw error;
  }
};

// Child Profile Functions
export const syncChildProfile = async (childData) => {
  try {
    // Check if profile already exists
    const q = query(
      collection(db, PROFILES_COLLECTION), 
      where('localId', '==', childData.id.toString())
    );
    
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      // Create new profile
      const profileRef = await addDoc(collection(db, PROFILES_COLLECTION), {
        ...childData,
        localId: childData.id.toString(),
        lastSynced: new Date().toISOString()
      });
      return profileRef.id;
    } else {
      // Update existing profile
      const docRef = querySnapshot.docs[0].ref;
      await updateDoc(docRef, {
        ...childData,
        lastSynced: new Date().toISOString()
      });
      return querySnapshot.docs[0].id;
    }
  } catch (error) {
    console.error('Error syncing child profile:', error);
    throw error;
  }
};

export const getChildProfiles = () => {
  return new Promise((resolve, reject) => {
    const q = query(collection(db, PROFILES_COLLECTION), orderBy('created_at', 'desc'));
    
    onSnapshot(q, (snapshot) => {
      const profiles = [];
      snapshot.forEach(doc => {
        profiles.push({ id: doc.id, ...doc.data() });
      });
      resolve(profiles);
    }, reject);
  });
};

// Log Functions
export const syncLog = async (logData) => {
  try {
    const logRef = await addDoc(collection(db, LOGS_COLLECTION), {
      ...logData,
      syncedAt: new Date().toISOString()
    });
    return logRef.id;
  } catch (error) {
    console.error('Error syncing log:', error);
    throw error;
  }
};

export const getLogs = (childId) => {
  return new Promise((resolve, reject) => {
    const q = query(
      collection(db, LOGS_COLLECTION),
      where('childId', '==', childId.toString()),
      orderBy('timestamp', 'desc')
    );
    
    onSnapshot(q, (snapshot) => {
      const logs = [];
      snapshot.forEach(doc => {
        logs.push({ id: doc.id, ...doc.data() });
      });
      resolve(logs);
    }, reject);
  });
};

export default db;
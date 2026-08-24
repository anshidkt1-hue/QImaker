import {
  collection,
  doc,
  setDoc,
  getDoc,
  query,
  where,
  getDocs,
  deleteDoc,
  updateDoc,
  onSnapshot,
  writeBatch,
} from 'firebase/firestore';
import { db, auth } from './firebase';

// Cloud Storage Service using Firestore
const cloudStorage = {
  // Settings
  settings: {
    async get(userId) {
      if (!userId) return {};
      try {
        const docRef = doc(db, 'users', userId, 'data', 'settings');
        const docSnap = await getDoc(docRef);
        return docSnap.exists() ? docSnap.data() : {};
      } catch (error) {
        console.error('Error fetching settings:', error);
        return {};
      }
    },

    async save(userId, settings) {
      if (!userId) throw new Error('User not authenticated');
      try {
        const docRef = doc(db, 'users', userId, 'data', 'settings');
        await setDoc(docRef, settings, { merge: true });
      } catch (error) {
        console.error('Error saving settings:', error);
        throw error;
      }
    },

    onSnapshot(userId, callback) {
      if (!userId) return () => {};
      const docRef = doc(db, 'users', userId, 'data', 'settings');
      return onSnapshot(docRef, (doc) => {
        callback(doc.exists() ? doc.data() : {});
      });
    },
  },

  // Documents (Invoices & Proformas)
  documents: {
    async getAll(userId) {
      if (!userId) return [];
      try {
        const q = query(
          collection(db, 'users', userId, 'documents'),
          where('userId', '==', userId)
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      } catch (error) {
        console.error('Error fetching documents:', error);
        return [];
      }
    },

    async save(userId, document) {
      if (!userId) throw new Error('User not authenticated');
      try {
        const docRef = doc(db, 'users', userId, 'documents', document.id);
        await setDoc(docRef, {
          ...document,
          userId,
          updatedAt: new Date().toISOString(),
        }, { merge: true });
        return document.id;
      } catch (error) {
        console.error('Error saving document:', error);
        throw error;
      }
    },

    async delete(userId, documentId) {
      if (!userId) throw new Error('User not authenticated');
      try {
        await deleteDoc(doc(db, 'users', userId, 'documents', documentId));
      } catch (error) {
        console.error('Error deleting document:', error);
        throw error;
      }
    },

    onSnapshot(userId, callback) {
      if (!userId) return () => {};
      const q = query(collection(db, 'users', userId, 'documents'));
      return onSnapshot(q, (snapshot) => {
        const documents = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        callback(documents);
      });
    },
  },

  // Items
  items: {
    async getAll(userId) {
      if (!userId) return [];
      try {
        const q = query(collection(db, 'users', userId, 'items'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      } catch (error) {
        console.error('Error fetching items:', error);
        return [];
      }
    },

    async save(userId, items) {
      if (!userId) throw new Error('User not authenticated');
      try {
        const batch = writeBatch(db);
        items.forEach(item => {
          const docRef = doc(db, 'users', userId, 'items', item.id);
          batch.set(docRef, { ...item, userId }, { merge: true });
        });
        await batch.commit();
      } catch (error) {
        console.error('Error saving items:', error);
        throw error;
      }
    },

    async delete(userId, itemId) {
      if (!userId) throw new Error('User not authenticated');
      try {
        await deleteDoc(doc(db, 'users', userId, 'items', itemId));
      } catch (error) {
        console.error('Error deleting item:', error);
        throw error;
      }
    },

    onSnapshot(userId, callback) {
      if (!userId) return () => {};
      const q = query(collection(db, 'users', userId, 'items'));
      return onSnapshot(q, (snapshot) => {
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        callback(items);
      });
    },
  },

  // Clients
  clients: {
    async getAll(userId) {
      if (!userId) return [];
      try {
        const q = query(collection(db, 'users', userId, 'clients'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      } catch (error) {
        console.error('Error fetching clients:', error);
        return [];
      }
    },

    async save(userId, client) {
      if (!userId) throw new Error('User not authenticated');
      try {
        const docRef = doc(db, 'users', userId, 'clients', client.id);
        await setDoc(docRef, { ...client, userId }, { merge: true });
      } catch (error) {
        console.error('Error saving client:', error);
        throw error;
      }
    },

    async delete(userId, clientId) {
      if (!userId) throw new Error('User not authenticated');
      try {
        await deleteDoc(doc(db, 'users', userId, 'clients', clientId));
      } catch (error) {
        console.error('Error deleting client:', error);
        throw error;
      }
    },

    onSnapshot(userId, callback) {
      if (!userId) return () => {};
      const q = query(collection(db, 'users', userId, 'clients'));
      return onSnapshot(q, (snapshot) => {
        const clients = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        callback(clients);
      });
    },
  },
};

export default cloudStorage;

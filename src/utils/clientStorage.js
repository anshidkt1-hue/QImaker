const CLIENTS_KEY = 'qntn_clients';

const clientStorage = {
  // Get all clients
  getAll: () => {
    try {
      const data = localStorage.getItem(CLIENTS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading clients:', error);
      return [];
    }
  },

  // Get single client by ID
  getById: (id) => {
    const clients = clientStorage.getAll();
    return clients.find(c => c.id === id);
  },

  // Add new client
  add: (client) => {
    try {
      const clients = clientStorage.getAll();
      const newClient = {
        id: Date.now().toString(),
        ...client,
        createdAt: new Date().toISOString(),
      };
      clients.push(newClient);
      localStorage.setItem(CLIENTS_KEY, JSON.stringify(clients));
      return newClient;
    } catch (error) {
      console.error('Error adding client:', error);
      throw error;
    }
  },

  // Update existing client
  update: (id, clientData) => {
    try {
      const clients = clientStorage.getAll();
      const index = clients.findIndex(c => c.id === id);
      if (index === -1) throw new Error('Client not found');

      clients[index] = {
        ...clients[index],
        ...clientData,
        id, // Preserve ID
        createdAt: clients[index].createdAt, // Preserve creation date
      };
      localStorage.setItem(CLIENTS_KEY, JSON.stringify(clients));
      return clients[index];
    } catch (error) {
      console.error('Error updating client:', error);
      throw error;
    }
  },

  // Delete client
  delete: (id) => {
    try {
      const clients = clientStorage.getAll();
      const filtered = clients.filter(c => c.id !== id);
      localStorage.setItem(CLIENTS_KEY, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Error deleting client:', error);
      throw error;
    }
  },

  // Search clients
  search: (query) => {
    const clients = clientStorage.getAll();
    const q = query.toLowerCase();
    return clients.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      c.phone?.includes(q)
    );
  },
};

export default clientStorage;

const STORAGE_KEYS = {
  QUOTATIONS: 'qntnmaker_quotations',
  INVOICES: 'qntnmaker_invoices',
  SETTINGS: 'qntnmaker_settings',
  CLIENTS: 'qntnmaker_clients',
};

const defaultSettings = {
  businessName: 'Your Business Name',
  businessEmail: 'info@yourbusiness.com',
  businessPhone: '+1 (555) 123-4567',
  businessAddress: '123 Business Street, City, State ZIP',
  taxId: 'TAX123456',
  logo: null,
  currency: 'USD',
  invoicePrefix: 'INV',
  quotationPrefix: 'QT',
};

export const storage = {
  quotations: {
    getAll: () => {
      const data = localStorage.getItem(STORAGE_KEYS.QUOTATIONS);
      return data ? JSON.parse(data) : [];
    },
    get: (id) => {
      const all = storage.quotations.getAll();
      return all.find(q => q.id === id);
    },
    save: (quotation) => {
      const all = storage.quotations.getAll();
      const index = all.findIndex(q => q.id === quotation.id);
      if (index === -1) {
        all.push(quotation);
      } else {
        all[index] = quotation;
      }
      localStorage.setItem(STORAGE_KEYS.QUOTATIONS, JSON.stringify(all));
      return quotation;
    },
    delete: (id) => {
      let all = storage.quotations.getAll();
      all = all.filter(q => q.id !== id);
      localStorage.setItem(STORAGE_KEYS.QUOTATIONS, JSON.stringify(all));
    },
  },

  invoices: {
    getAll: () => {
      const data = localStorage.getItem(STORAGE_KEYS.INVOICES);
      return data ? JSON.parse(data) : [];
    },
    get: (id) => {
      const all = storage.invoices.getAll();
      return all.find(i => i.id === id);
    },
    save: (invoice) => {
      const all = storage.invoices.getAll();
      const index = all.findIndex(i => i.id === invoice.id);
      if (index === -1) {
        all.push(invoice);
      } else {
        all[index] = invoice;
      }
      localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(all));
      return invoice;
    },
    delete: (id) => {
      let all = storage.invoices.getAll();
      all = all.filter(i => i.id !== id);
      localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(all));
    },
  },

  settings: {
    get: () => {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? { ...defaultSettings, ...JSON.parse(data) } : defaultSettings;
    },
    save: (settings) => {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
      return settings;
    },
  },

  clients: {
    getAll: () => {
      const data = localStorage.getItem(STORAGE_KEYS.CLIENTS);
      return data ? JSON.parse(data) : [];
    },
    save: (client) => {
      const all = storage.clients.getAll();
      const index = all.findIndex(c => c.id === client.id);
      if (index === -1) {
        all.push(client);
      } else {
        all[index] = client;
      }
      localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(all));
      return client;
    },
  },

  clear: () => {
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
  },
};

export default storage;

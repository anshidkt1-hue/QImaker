import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import clientStorage from '../utils/clientStorage';
import ClientForm from './ClientForm';

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [filteredClients, setFilteredClients] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingClientId, setEditingClientId] = useState(null);

  useEffect(() => {
    loadClients();
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      setFilteredClients(clientStorage.search(searchQuery));
    } else {
      setFilteredClients(clients);
    }
  }, [searchQuery, clients]);

  const loadClients = () => {
    setClients(clientStorage.getAll());
  };

  const handleAddClient = () => {
    setEditingClientId(null);
    setShowForm(true);
  };

  const handleEditClient = (clientId) => {
    setEditingClientId(clientId);
    setShowForm(true);
  };

  const handleDeleteClient = (clientId) => {
    if (window.confirm('Are you sure you want to delete this client?')) {
      try {
        clientStorage.delete(clientId);
        loadClients();
      } catch (error) {
        alert('Error deleting client: ' + error.message);
      }
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingClientId(null);
  };

  const handleFormSave = () => {
    loadClients();
    handleFormClose();
  };

  if (showForm) {
    return <ClientForm clientId={editingClientId} onClose={handleFormClose} onSave={handleFormSave} />;
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Clients</h1>
          <p className="text-gray-600">Manage your client information</p>
        </div>
        <button
          onClick={handleAddClient}
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Client
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, email, or phone"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-10"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="card">
          <div className="card-body">
            <div className="text-gray-500 text-sm font-semibold mb-2">TOTAL CLIENTS</div>
            <div className="text-3xl font-bold text-blue-600">{clients.length}</div>
          </div>
        </div>
      </div>

      {/* Clients Table */}
      {filteredClients.length > 0 ? (
        <div className="card">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4 font-semibold text-gray-900">NAME</th>
                <th className="text-left p-4 font-semibold text-gray-900">EMAIL</th>
                <th className="text-left p-4 font-semibold text-gray-900">PHONE</th>
                <th className="text-left p-4 font-semibold text-gray-900">CITY</th>
                <th className="text-left p-4 font-semibold text-gray-900">GST NO</th>
                <th className="text-right p-4 font-semibold text-gray-900">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.map((client) => (
                <tr key={client.id} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-gray-900 font-medium">{client.name}</td>
                  <td className="p-4 text-gray-600">{client.email || '-'}</td>
                  <td className="p-4 text-gray-600">{client.phone}</td>
                  <td className="p-4 text-gray-600">{client.city || '-'}</td>
                  <td className="p-4 text-gray-600">{client.gstNumber || '-'}</td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => handleEditClient(client.id)}
                      className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteClient(client.id)}
                      className="inline-flex items-center gap-2 text-red-600 hover:text-red-800 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card">
          <div className="card-body text-center py-12">
            <p className="text-gray-500 mb-4">
              {searchQuery ? 'No clients found matching your search' : 'No clients yet'}
            </p>
            {!searchQuery && (
              <button
                onClick={handleAddClient}
                className="btn btn-primary inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Your First Client
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import { FileText, BarChart3, Settings as SettingsIcon, Plus } from 'lucide-react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import DocumentForm from './components/DocumentForm';
import Settings from './components/Settings';
import ItemsManager from './components/ItemsManager';
import Clients from './components/Clients';
import storage from './utils/storage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [editingDocument, setEditingDocument] = useState(null);
  const [documentType, setDocumentType] = useState('quotation');

  const handleCreateDocument = (type) => {
    setDocumentType(type);
    setEditingDocument(null);
    setCurrentPage(`${type}-form`);
  };

  const handleEditDocument = (document) => {
    setDocumentType(document.type);
    setEditingDocument(document);
    setCurrentPage(`${document.type}-form`);
  };

  const renderPage = () => {
    const settings = storage.settings.get();

    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard
            onCreateQuotation={() => handleCreateDocument('quotation')}
            onCreateInvoice={() => handleCreateDocument('invoice')}
            onEditDocument={handleEditDocument}
          />
        );

      case 'quotations-list':
        return (
          <Dashboard
            onCreateQuotation={() => handleCreateDocument('quotation')}
            onCreateInvoice={() => handleCreateDocument('invoice')}
            onEditDocument={handleEditDocument}
            filterType="quotation"
          />
        );

      case 'invoices-list':
        return (
          <Dashboard
            onCreateQuotation={() => handleCreateDocument('quotation')}
            onCreateInvoice={() => handleCreateDocument('invoice')}
            onEditDocument={handleEditDocument}
            filterType="invoice"
          />
        );

      case 'quotation-form':
        return (
          <DocumentForm
            type="quotation"
            initialDocument={editingDocument}
            settings={settings}
            onClose={() => setCurrentPage('quotations-list')}
            onSave={() => setCurrentPage('quotations-list')}
          />
        );

      case 'invoice-form':
        return (
          <DocumentForm
            type="invoice"
            initialDocument={editingDocument}
            settings={settings}
            onClose={() => setCurrentPage('invoices-list')}
            onSave={() => setCurrentPage('invoices-list')}
          />
        );

      case 'settings':
        return (
          <Settings
            onClose={() => setCurrentPage('dashboard')}
            onSave={() => setCurrentPage('dashboard')}
          />
        );

      case 'items':
        return (
          <ItemsManager
            onClose={() => setCurrentPage('dashboard')}
          />
        );

      case 'clients':
        return (
          <Clients />
        );

      default:
        return <Dashboard onCreateQuotation={() => handleCreateDocument('quotation')} onCreateInvoice={() => handleCreateDocument('invoice')} onEditDocument={handleEditDocument} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Navigation
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />
      <main className="flex-1 overflow-auto">
        {renderPage()}
      </main>
    </div>
  );
}

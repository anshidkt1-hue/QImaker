import { useState } from 'react';
import { Menu, X } from 'lucide-react';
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
  const [sidebarOpen, setSidebarOpen] = useState(false);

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

  const handleNavigate = (page) => {
    setCurrentPage(page);
    setSidebarOpen(false);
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
      {/* Mobile Menu Button */}
      <div className="fixed top-0 left-0 right-0 md:hidden bg-white border-b border-gray-200 z-50 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <h1 className="text-lg font-bold">QImaker</h1>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed md:relative top-0 left-0 bottom-0 w-56 bg-white border-r border-gray-200 z-40 md:z-0 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <Navigation
          currentPage={currentPage}
          onNavigate={handleNavigate}
        />
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed md:hidden inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-auto mt-14 md:mt-0">
        {renderPage()}
      </main>
    </div>
  );
}

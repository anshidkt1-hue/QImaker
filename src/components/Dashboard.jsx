import { useState, useEffect } from 'react';
import { Plus, Eye, Edit2, Trash2, Check, X, Search, Download } from 'lucide-react';
import storage from '../utils/storage';
import { formatDate } from '../utils/dateFormatters';
import { formatCurrency } from '../utils/calculations';
import PDFPreview from './PDFPreview';

const ITEMS_PER_PAGE = 10;

function DocumentTable({ documents, type, onEdit, onDelete, onPreview, searchTerm, statusFilter }) {
  const filtered = documents.filter(doc => {
    const matchesSearch = doc.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.client.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    const colors = {
      sent: { bg: '#fed7aa', text: '#92400e', label: 'Sent' },
      accepted: { bg: '#d1fae5', text: '#065f46', label: 'Accepted' },
      invoiced: { bg: '#dbeafe', text: '#1e40af', label: 'Invoiced' },
      draft: { bg: '#f3f4f6', text: '#6b7280', label: 'Draft' },
      rejected: { bg: '#fee2e2', text: '#991b1b', label: 'Rejected' },
      paid: { bg: '#d1fae5', text: '#065f46', label: 'Paid' },
      pending: { bg: '#fecaca', text: '#991b1b', label: 'Pending' },
    };
    return colors[status] || { bg: '#e5e7eb', text: '#4b5563', label: status.toUpperCase() };
  };

  if (filtered.length === 0) {
    return <div style={{ padding: '40px 20px', textAlign: 'center', color: '#9ca3af' }}>No documents found</div>;
  }

  // Sort by date descending (newest first)
  const sorted = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));
  const visibleDocs = sorted.slice(0, 5);

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f9fafb', borderBottom: '1px solid #f0f0f0' }}>
            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase' }}>
              {type === 'quotation' ? 'PROFORMA #' : 'INVOICE #'}
            </th>
            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase' }}>
              CUSTOMER
            </th>
            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase' }}>
              DATE
            </th>
            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase' }}>
              AMOUNT
            </th>
            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase' }}>
              STATUS
            </th>
            <th style={{ padding: '12px 16px', textAlign: 'center', fontSize: '12px', fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase' }}>
              ACTIONS
            </th>
          </tr>
        </thead>
        <tbody>
          {visibleDocs.map((doc) => {
            const statusColor = getStatusColor(doc.status);
            return (
              <tr key={doc.id} style={{
                borderBottom: '1px solid #f0f0f0',
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fafaf9'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <td style={{ padding: '12px 16px', fontSize: '14px', fontWeight: '600', color: '#2563eb' }}>
                  {doc.number}
                </td>
                <td style={{ padding: '12px 16px', fontSize: '14px', color: '#1f2937', fontWeight: '500' }}>
                  {doc.client.name}
                </td>
                <td style={{ padding: '12px 16px', fontSize: '14px', color: '#6b7280' }}>
                  {formatDate(doc.date)}
                </td>
                <td style={{ padding: '12px 16px', fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>
                  {formatCurrency(doc.total)}
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <span style={{
                    display: 'inline-block',
                    padding: '4px 12px',
                    background: statusColor.bg,
                    color: statusColor.text,
                    fontSize: '12px',
                    fontWeight: '600',
                    borderRadius: '4px',
                  }}>
                    {statusColor.label}
                  </span>
                </td>
                <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                  <div style={{ display: 'flex', gap: '4px', justifyContent: 'center' }}>
                    <button
                      onClick={() => onPreview(doc)}
                      style={{
                        padding: '6px',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#6b7280',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                      title="View"
                    >
                      <Eye size={18} />
                    </button>
                    <button
                      onClick={() => onEdit(doc)}
                      style={{
                        padding: '6px',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#6b7280',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                      title="Edit"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      style={{
                        padding: '6px',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#6b7280',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                      title="Approve"
                    >
                      <Check size={18} />
                    </button>
                    <button
                      onClick={() => onDelete(doc.id)}
                      style={{
                        padding: '6px',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#dc2626',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                      title="Delete"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function Dashboard({ onCreateQuotation, onCreateInvoice, onEditDocument, filterType = null }) {
  const [quotations, setQuotations] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [previewDocument, setPreviewDocument] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setQuotations(storage.quotations.getAll());
    setInvoices(storage.invoices.getAll());
  };

  const settings = storage.settings.get();

  const handleDeleteQuotation = (id) => {
    if (confirm('Are you sure you want to delete this Invoice Proforma?')) {
      storage.quotations.delete(id);
      loadData();
    }
  };

  const handleDeleteInvoice = (id) => {
    if (confirm('Are you sure you want to delete this invoice?')) {
      storage.invoices.delete(id);
      loadData();
    }
  };

  const handlePreview = (document) => {
    setPreviewDocument(document);
  };

  const quotationStats = {
    total: quotations.length,
    pending: quotations.filter(q => q.status === 'draft' || q.status === 'sent').length,
    accepted: quotations.filter(q => q.status === 'accepted').length,
    invoiced: quotations.filter(q => q.status === 'invoiced').length,
    rejected: quotations.filter(q => q.status === 'rejected').length,
  };

  // Show stats cards only on Dashboard, not on filtered views
  const shouldShowStats = !filterType;

  const pageTitle = filterType === 'quotation' ? 'Invoice Proforma' : filterType === 'invoice' ? 'Invoices' : 'Dashboard';
  const pageSubtitle = filterType === 'quotation'
    ? 'Create proforma invoices, collect advances, and convert to invoices.'
    : filterType === 'invoice'
    ? 'Manage all your invoices and track payments.'
    : 'Manage your Invoice Proforma and invoices.';

  return (
    <div style={{ padding: '24px 16px', background: '#f5f3f0', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
          <div>
            <h1 style={{ fontSize: 'clamp(28px, 5vw, 36px)', fontWeight: '700', color: '#1f2937', margin: 0, marginBottom: '8px' }}>
              {pageTitle}
            </h1>
            <p style={{ color: '#9ca3af', fontSize: 'clamp(13px, 2vw, 14px)', margin: 0 }}>
              {pageSubtitle}
            </p>
          </div>

          {/* Small buttons in top-right for filtered views */}
          {filterType === 'quotation' && (
            <button
              onClick={onCreateQuotation}
              style={{
                padding: '8px 16px',
                background: '#2563eb',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 2px 4px rgba(37, 99, 235, 0.3)',
                whiteSpace: 'nowrap',
              }}
            >
              <Plus size={16} />
              New Invoice Proforma
            </button>
          )}

          {filterType === 'invoice' && (
            <button
              onClick={onCreateInvoice}
              style={{
                padding: '8px 16px',
                background: '#16a34a',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 2px 4px rgba(22, 163, 74, 0.3)',
                whiteSpace: 'nowrap',
              }}
            >
              <Plus size={16} />
              New Invoice
            </button>
          )}
        </div>

        {/* Action Buttons - Only on Dashboard */}
        {!filterType && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '32px' }}>
            <button
              onClick={onCreateQuotation}
              style={{
                padding: '20px 24px',
                background: '#2563eb',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#1d4ed8';
                e.target.style.boxShadow = '0 6px 16px rgba(37, 99, 235, 0.35)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#2563eb';
                e.target.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.25)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <Plus size={22} />
              New Invoice Proforma
            </button>

            <button
              onClick={onCreateInvoice}
              style={{
                padding: '20px 24px',
                background: '#16a34a',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                boxShadow: '0 4px 12px rgba(22, 163, 74, 0.25)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#15803d';
                e.target.style.boxShadow = '0 6px 16px rgba(22, 163, 74, 0.35)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#16a34a';
                e.target.style.boxShadow = '0 4px 12px rgba(22, 163, 74, 0.25)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <Plus size={22} />
              New Invoice
            </button>
          </div>
        )}

        {/* Stats Cards - Only on Dashboard */}
        {shouldShowStats && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
            <div style={{
              padding: '24px',
              background: 'white',
              borderRadius: '8px',
              border: '2px solid #2563eb',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            }}>
              <p style={{ color: '#9ca3af', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', margin: 0, marginBottom: '8px' }}>
                TOTAL INVOICE PROFORMA
              </p>
              <p style={{ fontSize: 'clamp(24px, 5vw, 32px)', fontWeight: '700', color: '#1f2937', margin: 0 }}>
                {quotationStats.total}
              </p>
            </div>

            <div style={{
              padding: '24px',
              background: 'white',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            }}>
              <p style={{ color: '#9ca3af', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', margin: 0, marginBottom: '8px' }}>
                PENDING
              </p>
              <p style={{ fontSize: 'clamp(24px, 5vw, 32px)', fontWeight: '700', color: '#ea580c', margin: 0 }}>
                {quotationStats.pending}
              </p>
              <p style={{ color: '#9ca3af', fontSize: '12px', margin: 0, marginTop: '4px' }}>
                Draft or awaiting response
              </p>
            </div>

            <div style={{
              padding: '24px',
              background: 'white',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            }}>
              <p style={{ color: '#9ca3af', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', margin: 0, marginBottom: '8px' }}>
                ACCEPTED
              </p>
              <p style={{ fontSize: 'clamp(24px, 5vw, 32px)', fontWeight: '700', color: '#059669', margin: 0 }}>
                {quotationStats.accepted}
              </p>
              <p style={{ color: '#9ca3af', fontSize: '12px', margin: 0, marginTop: '4px' }}>
                Advance collected, awaiting invoice
              </p>
            </div>

            <div style={{
              padding: '24px',
              background: 'white',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            }}>
              <p style={{ color: '#9ca3af', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', margin: 0, marginBottom: '8px' }}>
                INVOICED
              </p>
              <p style={{ fontSize: 'clamp(24px, 5vw, 32px)', fontWeight: '700', color: '#2563eb', margin: 0 }}>
                {quotationStats.invoiced}
              </p>
              <p style={{ color: '#9ca3af', fontSize: '12px', margin: 0, marginTop: '4px' }}>
                Converted to sales
              </p>
            </div>

            <div style={{
              padding: '24px',
              background: 'white',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            }}>
              <p style={{ color: '#9ca3af', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', margin: 0, marginBottom: '8px' }}>
                REJECTED
              </p>
              <p style={{ fontSize: 'clamp(24px, 5vw, 32px)', fontWeight: '700', color: '#dc2626', margin: 0 }}>
                {quotationStats.rejected}
              </p>
              <p style={{ color: '#9ca3af', fontSize: '12px', margin: 0, marginTop: '4px' }}>
                Rejected by customer
              </p>
            </div>
          </div>
        )}

        {/* Show separate sections on Dashboard */}
        {!filterType && (
          <>
            {/* Invoice Proforma Section */}
            <div style={{
              background: 'white',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              overflow: 'hidden',
              marginBottom: '32px',
            }}>
              <div style={{ padding: '24px', borderBottom: '1px solid #f0f0f0' }}>
                <h2 style={{ fontSize: 'clamp(16px, 3vw, 18px)', fontWeight: '700', color: '#1f2937', margin: 0, marginBottom: '16px' }}>
                  Invoice Proforma
                </h2>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    background: '#f9fafb',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    flex: 1,
                    minWidth: '200px',
                  }}>
                    <Search size={18} style={{ color: '#d1d5db', marginRight: '8px' }} />
                    <input
                      type="text"
                      placeholder="Search quote # or customer..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        fontSize: '14px',
                        flex: 1,
                        outline: 'none',
                      }}
                    />
                  </div>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    style={{
                      padding: '8px 12px',
                      border: '1px solid #e5e7eb',
                      borderRadius: '6px',
                      fontSize: '14px',
                      background: 'white',
                      cursor: 'pointer',
                    }}
                  >
                    <option value="all">All Status</option>
                    <option value="draft">Draft</option>
                    <option value="sent">Sent</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Rejected</option>
                  </select>

                  <button style={{
                    padding: '8px 12px',
                    background: '#f9fafb',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '13px',
                    color: '#6b7280',
                    fontWeight: '500',
                  }}>
                    <Download size={16} />
                    Export CSV
                  </button>
                </div>
              </div>
              <DocumentTable
                documents={quotations}
                type="quotation"
                onEdit={onEditDocument}
                onDelete={handleDeleteQuotation}
                onPreview={handlePreview}
                searchTerm={searchTerm}
                statusFilter={statusFilter}
              />
            </div>

            {/* Invoices Section */}
            <div style={{
              background: 'white',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              overflow: 'hidden',
            }}>
              <div style={{ padding: '24px', borderBottom: '1px solid #f0f0f0' }}>
                <h2 style={{ fontSize: 'clamp(16px, 3vw, 18px)', fontWeight: '700', color: '#1f2937', margin: 0, marginBottom: '16px' }}>
                  Invoices
                </h2>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    background: '#f9fafb',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    flex: 1,
                    minWidth: '200px',
                  }}>
                    <Search size={18} style={{ color: '#d1d5db', marginRight: '8px' }} />
                    <input
                      type="text"
                      placeholder="Search invoice # or customer..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        fontSize: '14px',
                        flex: 1,
                        outline: 'none',
                      }}
                    />
                  </div>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    style={{
                      padding: '8px 12px',
                      border: '1px solid #e5e7eb',
                      borderRadius: '6px',
                      fontSize: '14px',
                      background: 'white',
                      cursor: 'pointer',
                    }}
                  >
                    <option value="all">All Status</option>
                    <option value="draft">Draft</option>
                    <option value="sent">Sent</option>
                    <option value="paid">Paid</option>
                    <option value="pending">Pending</option>
                  </select>

                  <button style={{
                    padding: '8px 12px',
                    background: '#f9fafb',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '13px',
                    color: '#6b7280',
                    fontWeight: '500',
                  }}>
                    <Download size={16} />
                    Export CSV
                  </button>
                </div>
              </div>
              <DocumentTable
                documents={invoices}
                type="invoice"
                onEdit={onEditDocument}
                onDelete={handleDeleteInvoice}
                onPreview={handlePreview}
                searchTerm={searchTerm}
                statusFilter={statusFilter}
              />
            </div>
          </>
        )}

        {/* Show filtered list views */}
        {filterType && (
          <div style={{
            background: 'white',
            borderRadius: '8px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            overflow: 'hidden',
          }}>
            <div style={{ padding: '24px', borderBottom: '1px solid #f0f0f0' }}>
              <h2 style={{ fontSize: 'clamp(16px, 3vw, 18px)', fontWeight: '700', color: '#1f2937', margin: 0, marginBottom: '16px' }}>
                {filterType === 'quotation' ? 'Invoice Proforma' : 'Invoices'}
              </h2>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: '#f9fafb',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  flex: 1,
                  minWidth: '200px',
                }}>
                  <Search size={18} style={{ color: '#d1d5db', marginRight: '8px' }} />
                  <input
                    type="text"
                    placeholder={`Search ${filterType === 'quotation' ? 'proforma' : 'invoice'} # or customer...`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      fontSize: '14px',
                      flex: 1,
                      outline: 'none',
                    }}
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  style={{
                    padding: '8px 12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px',
                    fontSize: '14px',
                    background: 'white',
                    cursor: 'pointer',
                  }}
                >
                  <option value="all">All Status</option>
                  {filterType === 'quotation' ? (
                    <>
                      <option value="draft">Draft</option>
                      <option value="sent">Sent</option>
                      <option value="accepted">Accepted</option>
                      <option value="rejected">Rejected</option>
                    </>
                  ) : (
                    <>
                      <option value="draft">Draft</option>
                      <option value="sent">Sent</option>
                      <option value="paid">Paid</option>
                      <option value="pending">Pending</option>
                    </>
                  )}
                </select>

                <button style={{
                  padding: '8px 12px',
                  background: '#f9fafb',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '13px',
                  color: '#6b7280',
                  fontWeight: '500',
                }}>
                  <Download size={16} />
                  Export CSV
                </button>
              </div>
            </div>
            <DocumentTable
              documents={filterType === 'quotation' ? quotations : invoices}
              type={filterType}
              onEdit={onEditDocument}
              onDelete={filterType === 'quotation' ? handleDeleteQuotation : handleDeleteInvoice}
              onPreview={handlePreview}
              searchTerm={searchTerm}
              statusFilter={statusFilter}
            />
          </div>
        )}

        {/* PDF Preview Modal */}
        {previewDocument && (
          <PDFPreview
            document={previewDocument}
            settings={settings}
            onClose={() => setPreviewDocument(null)}
          />
        )}
      </div>
    </div>
  );
}

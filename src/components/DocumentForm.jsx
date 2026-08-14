import { useState, useEffect } from 'react';
import { X, Download, FileText, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import storage from '../utils/storage';
import clientStorage from '../utils/clientStorage';
import { useDocumentForm } from '../hooks/useDocumentForm';
import { usePDF } from '../hooks/usePDF';
import { formatCurrency } from '../utils/calculations';
import { generateDocumentNumber } from '../utils/documentNumbering';
import PDFPreview from './PDFPreview';

export default function DocumentForm({
  type = 'quotation',
  initialDocument = null,
  settings = {},
  onClose,
  onSave,
}) {
  const {
    document,
    updateClientField,
    updateDocumentField,
    addLineItem,
    updateLineItem,
    removeLineItem,
    setDiscount,
  } = useDocumentForm(type, initialDocument, settings);

  const { generate, generating } = usePDF();
  const [showPreview, setShowPreview] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});
  const [items, setItems] = useState([]);
  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [newItemData, setNewItemData] = useState({ description: '', unitPrice: '', lineItemIdx: null });
  const [clients, setClients] = useState([]);
  const [selectedClientId, setSelectedClientId] = useState('');

  useEffect(() => {
    const savedItems = JSON.parse(localStorage.getItem('items')) || [];
    setItems(savedItems);

    // Load clients
    const allClients = clientStorage.getAll();
    setClients(allClients);
  }, []);

  const handleSelectClient = (clientId) => {
    setSelectedClientId(clientId);
    if (clientId) {
      const client = clientStorage.getById(clientId);
      if (client) {
        updateClientField('name', client.name);
        updateClientField('email', client.email || '');
        updateClientField('phone', client.phone || '');
        updateClientField('address', client.address || '');
        updateClientField('gstNumber', client.gstNumber || '');
      }
    }
  };

  const handleSelectItem = (idx, itemValue) => {
    if (itemValue === '__add_new__') {
      setNewItemData({ description: '', unitPrice: '', lineItemIdx: idx });
      setShowAddItemModal(true);
    } else {
      const selectedItem = items.find(item => item.id === itemValue);
      if (selectedItem) {
        updateLineItem(idx, { description: selectedItem.description, unitPrice: selectedItem.unitPrice, hsn: selectedItem.hsn });
      }
    }
  };

  const handleAddNewItem = () => {
    if (!newItemData.description.trim() || !newItemData.unitPrice) {
      alert('Please fill in both description and unit price');
      return;
    }

    const newItem = {
      id: Date.now().toString(),
      description: newItemData.description,
      unitPrice: parseFloat(newItemData.unitPrice),
    };

    const updatedItems = [...items, newItem];
    localStorage.setItem('items', JSON.stringify(updatedItems));
    setItems(updatedItems);

    // Auto-fill the line item with the new item
    if (newItemData.lineItemIdx !== null) {
      updateLineItem(newItemData.lineItemIdx, {
        description: newItem.description,
        unitPrice: newItem.unitPrice,
      });
    }

    setShowAddItemModal(false);
    setNewItemData({ description: '', unitPrice: '', lineItemIdx: null });
  };

  useEffect(() => {
    if (!document.number) {
      handleGenerateDocumentNumber();
    }
  }, []);

  const handleGenerateDocumentNumber = () => {
    const newNumber = generateDocumentNumber();
    updateDocumentField('number', newNumber);
  };

  const validateForm = () => {
    const errors = {};
    if (!document.client.name.trim()) errors.clientName = 'Required';
    if (!document.client.email.trim()) errors.clientEmail = 'Required';
    if (document.lineItems.length === 0) errors.lineItems = 'Add at least one item';
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;
    try {
      if (type === 'quotation') {
        storage.quotations.save(document);
      } else {
        storage.invoices.save(document);
      }
      onSave();
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const handleDownloadPDF = async () => {
    if (!validateForm()) return;
    try {
      await generate(document, settings, type);
    } catch (error) {
      alert('PDF Error: ' + error.message);
    }
  };

  const handleAcceptProforma = () => {
    if (type !== 'quotation') return;
    if (!validateForm()) return;

    const updatedDoc = {
      ...document,
      status: 'accepted',
    };

    try {
      storage.quotations.save(updatedDoc);
      alert('Invoice Proforma marked as Accepted!');
      onSave();
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const handleConvertToInvoice = () => {
    if (type !== 'quotation') return;
    if (!validateForm()) return;

    const invoice = {
      ...document,
      id: Date.now().toString(),
      type: 'invoice',
      number: generateDocumentNumber(),
      status: 'draft',
      conversions: { quotationId: document.id, convertedDate: new Date().toISOString() },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    storage.invoices.save(invoice);
    alert('✓ Converted to Invoice');
    onSave();
  };

  const docTitle = type === 'quotation' ? 'Invoice Proforma' : 'Invoice';

  return (
    <div style={{ minHeight: '100vh', background: '#f5f3f0', padding: '32px 16px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#1f2937', margin: 0, marginBottom: '8px' }}>
              {initialDocument ? `Edit ${docTitle}` : `Create ${docTitle}`}
            </h1>
            <p style={{ color: '#9ca3af', fontSize: '14px', margin: 0 }}>
              {type === 'quotation' ? 'Create an Invoice Proforma for your client' : 'Create an invoice for billing'}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{ padding: '8px', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '28px', color: '#d1d5db', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            ✕
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Main Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Quick Info Card */}
            <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', padding: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Number</label>
                  <input
                    type="text"
                    value={document.number}
                    style={{ width: '100%', padding: '10px 12px', fontSize: '14px', fontWeight: '600', color: '#2563eb', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: '6px' }}
                    disabled
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Date</label>
                  <input
                    type="date"
                    value={document.date}
                    onChange={(e) => updateDocumentField('date', e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', fontSize: '14px', border: '1px solid #e5e7eb', borderRadius: '6px' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Due Date</label>
                  <input
                    type="date"
                    value={document.dueDate || ''}
                    onChange={(e) => updateDocumentField('dueDate', e.target.value || null)}
                    style={{ width: '100%', padding: '10px 12px', fontSize: '14px', border: '1px solid #e5e7eb', borderRadius: '6px' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Status</label>
                  <select
                    value={document.status}
                    onChange={(e) => updateDocumentField('status', e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', fontSize: '14px', border: '1px solid #e5e7eb', borderRadius: '6px' }}
                  >
                    <option value="draft">Draft</option>
                    <option value="sent">Sent</option>
                    {type === 'quotation' ? (
                      <>
                        <option value="accepted">Accepted</option>
                        <option value="rejected">Rejected</option>
                      </>
                    ) : (
                      <option value="paid">Paid</option>
                    )}
                  </select>
                </div>
              </div>
            </div>

            {/* Bill To Card */}
            <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', padding: '24px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#1f2937', textTransform: 'uppercase', marginBottom: '16px', paddingBottom: '0', borderBottom: 'none' }}>Bill To</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Client Selector */}
                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>Select Client</label>
                  <select
                    value={selectedClientId}
                    onChange={(e) => handleSelectClient(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', fontSize: '14px', border: '1px solid #e5e7eb', borderRadius: '6px', boxSizing: 'border-box' }}
                  >
                    <option value="">-- Select a client --</option>
                    {clients.map(client => (
                      <option key={client.id} value={client.id}>{client.name}</option>
                    ))}
                  </select>
                  <p style={{ fontSize: '11px', color: '#9ca3af', margin: '4px 0 0 0' }}>Select an existing client or enter details manually below</p>
                </div>

                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>Client Name *</label>
                  <input
                    type="text"
                    value={document.client.name}
                    onChange={(e) => updateClientField('name', e.target.value)}
                    placeholder="Enter client name"
                    style={{ width: '100%', padding: '10px 12px', fontSize: '14px', border: validationErrors.clientName ? '1px solid #dc2626' : '1px solid #e5e7eb', borderRadius: '6px', boxSizing: 'border-box' }}
                  />
                  {validationErrors.clientName && <p style={{ fontSize: '12px', color: '#dc2626', margin: '4px 0 0 0' }}>{validationErrors.clientName}</p>}
                </div>

                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>Email *</label>
                  <input
                    type="email"
                    value={document.client.email}
                    onChange={(e) => updateClientField('email', e.target.value)}
                    placeholder="Enter email address"
                    style={{ width: '100%', padding: '10px 12px', fontSize: '14px', border: validationErrors.clientEmail ? '1px solid #dc2626' : '1px solid #e5e7eb', borderRadius: '6px', boxSizing: 'border-box' }}
                  />
                  {validationErrors.clientEmail && <p style={{ fontSize: '12px', color: '#dc2626', margin: '4px 0 0 0' }}>{validationErrors.clientEmail}</p>}
                </div>

                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>Phone</label>
                  <input
                    type="tel"
                    value={document.client.phone}
                    onChange={(e) => updateClientField('phone', e.target.value)}
                    placeholder="Enter phone number"
                    style={{ width: '100%', padding: '10px 12px', fontSize: '14px', border: '1px solid #e5e7eb', borderRadius: '6px', boxSizing: 'border-box' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>Address</label>
                  <textarea
                    value={document.client.address}
                    onChange={(e) => updateClientField('address', e.target.value)}
                    placeholder="Enter address"
                    style={{ width: '100%', padding: '10px 12px', fontSize: '14px', border: '1px solid #e5e7eb', borderRadius: '6px', boxSizing: 'border-box', resize: 'none' }}
                    rows="2"
                  />
                </div>

                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '6px' }}>GST Number</label>
                  <input
                    type="text"
                    value={document.client.gstNumber || ''}
                    onChange={(e) => updateClientField('gstNumber', e.target.value)}
                    placeholder="Enter GST number"
                    style={{ width: '100%', padding: '10px 12px', fontSize: '14px', border: '1px solid #e5e7eb', borderRadius: '6px', boxSizing: 'border-box' }}
                  />
                </div>
              </div>
            </div>

            {/* Line Items Card */}
            <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', padding: '24px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#1f2937', textTransform: 'uppercase', marginBottom: '16px', paddingBottom: '0', borderBottom: 'none' }}>Items</h3>

              {validationErrors.lineItems && (
                <p style={{ fontSize: '12px', color: '#dc2626', marginBottom: '12px' }}>{validationErrors.lineItems}</p>
              )}

              <div style={{ overflowX: 'auto', border: '1px solid #e5e7eb', borderRadius: '6px' }}>
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ background: '#f3f4f6' }}>
                      <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase' }}>Description</th>
                      <th style={{ padding: '12px', textAlign: 'center', fontSize: '12px', fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase', width: '60px' }}>HSN</th>
                      <th style={{ padding: '12px', textAlign: 'center', fontSize: '12px', fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase', width: '70px' }}>Qty</th>
                      <th style={{ padding: '12px', textAlign: 'right', fontSize: '12px', fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase', width: '80px' }}>Rate</th>
                      <th style={{ padding: '12px', textAlign: 'center', fontSize: '12px', fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase', width: '60px' }}>Tax%</th>
                      <th style={{ padding: '12px', textAlign: 'right', fontSize: '12px', fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase', width: '80px' }}>Amount</th>
                      <th style={{ padding: '12px', textAlign: 'center', width: '40px' }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {document.lineItems.map((item, idx) => {
                      const total =
                        (item.quantity * item.unitPrice) +
                        (item.quantity * item.unitPrice * item.taxRate) / 100;
                      return (
                        <tr key={item.id} style={{ borderBottom: '1px solid #e5e7eb', background: idx % 2 === 0 ? '#f9fafb' : 'white' }}>
                          <td style={{ padding: '8px' }}>
                            <select
                              value={items.find(i => i.description === item.description)?.id || ''}
                              onChange={(e) => handleSelectItem(idx, e.target.value)}
                              style={{
                                width: '100%',
                                padding: '6px',
                                border: '1px solid #d1d5db',
                                borderRadius: '4px',
                                fontSize: '12px',
                                boxSizing: 'border-box',
                              }}
                            >
                              <option value="">Select an item or add new</option>
                              {items.map((it) => (
                                <option key={it.id} value={it.id}>
                                  {it.description} (₹{it.unitPrice.toFixed(2)})
                                </option>
                              ))}
                              <option value="__add_new__">+ Add new item</option>
                            </select>
                          </td>
                          <td style={{ padding: '8px', textAlign: 'center', fontSize: '12px', color: '#6b7280' }}>
                            {item.hsn || '-'}
                          </td>
                          <td style={{ padding: '8px' }}>
                            <input
                              type="number"
                              value={item.quantity}
                              onChange={(e) =>
                                updateLineItem(idx, {
                                  quantity: e.target.value === '' ? '' : parseFloat(e.target.value) || 0,
                                })
                              }
                              placeholder="1"
                              style={{
                                width: '100%',
                                padding: '6px',
                                border: '1px solid #d1d5db',
                                borderRadius: '4px',
                                fontSize: '12px',
                                textAlign: 'center',
                                boxSizing: 'border-box',
                              }}
                              step="0.01"
                            />
                          </td>
                          <td style={{ padding: '8px' }}>
                            <input
                              type="number"
                              value={item.unitPrice}
                              onChange={(e) =>
                                updateLineItem(idx, {
                                  unitPrice: e.target.value === '' ? '' : parseFloat(e.target.value) || 0,
                                })
                              }
                              placeholder="0"
                              style={{
                                width: '100%',
                                padding: '6px',
                                border: '1px solid #d1d5db',
                                borderRadius: '4px',
                                fontSize: '12px',
                                textAlign: 'right',
                                boxSizing: 'border-box',
                              }}
                              step="0.01"
                            />
                          </td>
                          <td style={{ padding: '8px' }}>
                            <input
                              type="number"
                              value={item.taxRate}
                              onChange={(e) =>
                                updateLineItem(idx, {
                                  taxRate: e.target.value === '' ? '' : parseFloat(e.target.value) || 0,
                                })
                              }
                              placeholder="0"
                              style={{
                                width: '100%',
                                padding: '6px',
                                border: '1px solid #d1d5db',
                                borderRadius: '4px',
                                fontSize: '12px',
                                textAlign: 'center',
                                boxSizing: 'border-box',
                              }}
                              max="100"
                              step="0.01"
                            />
                          </td>
                          <td style={{ padding: '8px', textAlign: 'right', fontWeight: '600', color: '#1f2937' }}>
                            {formatCurrency(total)}
                          </td>
                          <td style={{ padding: '8px', textAlign: 'center' }}>
                            <button
                              onClick={() => removeLineItem(idx)}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: '#dc2626',
                                cursor: 'pointer',
                                padding: '4px',
                              }}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <button
                onClick={addLineItem}
                style={{ marginTop: '16px', width: '100%', padding: '12px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.2s' }}
              >
                <Plus className="w-4 h-4" /> Add Item
              </button>
            </div>

            {/* Discount & Notes Card */}
            <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', padding: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Discount</label>
                  <input
                    type="number"
                    value={document.discount}
                    onChange={(e) => setDiscount(e.target.value === '' ? '' : Math.max(0, parseFloat(e.target.value) || 0))}
                    style={{ width: '100%', padding: '10px 12px', fontSize: '14px', border: '1px solid #e5e7eb', borderRadius: '6px', boxSizing: 'border-box' }}
                  />
                </div>
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Notes</label>
                <textarea
                  value={document.notes}
                  onChange={(e) => updateDocumentField('notes', e.target.value)}
                  placeholder="Payment instructions, terms, thank you message..."
                  style={{ width: '100%', padding: '10px 12px', fontSize: '14px', border: '1px solid #e5e7eb', borderRadius: '6px', boxSizing: 'border-box', resize: 'none' }}
                  rows="3"
                />
              </div>
            </div>
          </div>

          {/* Summary Card - Bottom */}
          <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', padding: '24px', marginTop: '12px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#1f2937', textTransform: 'uppercase', marginBottom: '16px', paddingBottom: '0', borderBottom: 'none' }}>Summary</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#9ca3af' }}>Subtotal:</span>
                  <span style={{ fontWeight: '600', color: '#1f2937' }}>{formatCurrency(document.subtotal)}</span>
                </div>
                {document.discount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#dc2626' }}>
                    <span>Discount:</span>
                    <span style={{ fontWeight: '600' }}>-{formatCurrency(document.discount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#9ca3af' }}>Tax:</span>
                  <span style={{ fontWeight: '600', color: '#1f2937' }}>{formatCurrency(document.tax)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: 'bold', background: '#2563eb', color: 'white', padding: '12px', borderRadius: '6px', marginTop: '12px' }}>
                  <span>TOTAL</span>
                  <span>{formatCurrency(document.total)}</span>
                </div>
              </div>
            </div>
        </div>
      </div>

      {/* Action Buttons - Below Summary */}
      <div style={{
        background: 'white',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        padding: '24px',
        marginTop: '12px',
        display: 'flex',
        gap: '12px',
        justifyContent: 'flex-end',
        alignItems: 'center',
        flexWrap: 'wrap',
      }}>
        <button
          onClick={onClose}
          style={{
            padding: '12px 24px',
            background: '#f3f4f6',
            color: '#374151',
            border: '1px solid #e5e7eb',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          Cancel
        </button>

        <button
          onClick={() => setShowPreview(!showPreview)}
          style={{
            padding: '12px 24px',
            background: '#f3f4f6',
            color: '#374151',
            border: '1px solid #e5e7eb',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.2s',
          }}
        >
          {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          {showPreview ? 'Hide' : 'Preview'}
        </button>

        <button
          onClick={handleDownloadPDF}
          disabled={generating}
          style={{
            padding: '12px 24px',
            background: '#059669',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            opacity: generating ? 0.6 : 1,
            transition: 'all 0.2s',
          }}
        >
          <Download className="w-4 h-4" />
          {generating ? 'Generating...' : 'Download PDF'}
        </button>

        {type === 'quotation' && (
          <button
            onClick={handleAcceptProforma}
            style={{
              padding: '12px 24px',
              background: '#16a34a',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => e.target.style.background = '#15803d'}
            onMouseLeave={(e) => e.target.style.background = '#16a34a'}
          >
            ✓ Accept
          </button>
        )}

        <button
          onClick={handleSave}
          style={{
            padding: '12px 32px',
            background: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '15px',
            fontWeight: '700',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
            transition: 'all 0.2s',
            minWidth: '160px',
            justifyContent: 'center',
          }}
          onMouseEnter={(e) => e.target.style.background = '#1d4ed8'}
          onMouseLeave={(e) => e.target.style.background = '#2563eb'}
        >
          <FileText className="w-5 h-5" />
          Save {docTitle}
        </button>
      </div>

      {/* PDF Preview Modal */}
      {showPreview && (
        <PDFPreview
          document={document}
          settings={settings}
          type={type}
          onClose={() => setShowPreview(false)}
        />
      )}

      {/* Add New Item Modal */}
      {showAddItemModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', borderRadius: '8px', padding: '24px', maxWidth: '400px', width: '90%', boxShadow: '0 20px 25px rgba(0,0,0,0.15)' }}>
            <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px', margin: 0 }}>Add New Item</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#666', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>Item Description</label>
                <input
                  type="text"
                  value={newItemData.description}
                  onChange={(e) => setNewItemData({ ...newItemData, description: e.target.value })}
                  placeholder="e.g., Web Development Services"
                  style={{ width: '100%', padding: '10px', fontSize: '14px', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#666', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>Unit Price (₹)</label>
                <input
                  type="number"
                  value={newItemData.unitPrice}
                  onChange={(e) => setNewItemData({ ...newItemData, unitPrice: e.target.value })}
                  placeholder="0.00"
                  style={{ width: '100%', padding: '10px', fontSize: '14px', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
                  min="0"
                  step="0.01"
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={handleAddNewItem}
                style={{ flex: 1, padding: '10px', background: '#1a5f3d', color: 'white', border: 'none', borderRadius: '4px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
              >
                Add Item
              </button>
              <button
                onClick={() => {
                  setShowAddItemModal(false);
                  setNewItemData({ description: '', unitPrice: '', lineItemIdx: null });
                }}
                style={{ flex: 1, padding: '10px', background: '#d1d5db', color: '#1f2937', border: 'none', borderRadius: '4px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

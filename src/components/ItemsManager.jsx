import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, Search } from 'lucide-react';
import storage from '../utils/storage';

const ITEMS_PER_PAGE = 10;

export default function ItemsManager({ onClose }) {
  const [items, setItems] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ description: '', unitPrice: '', hsn: '' });
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = () => {
    const savedItems = JSON.parse(localStorage.getItem('items')) || [];
    setItems(savedItems);
  };

  const handleAddItem = () => {
    if (!formData.description.trim() || !formData.unitPrice) return;

    if (editingId) {
      const updated = items.map(item =>
        item.id === editingId
          ? { ...item, description: formData.description, unitPrice: parseFloat(formData.unitPrice), hsn: formData.hsn }
          : item
      );
      localStorage.setItem('items', JSON.stringify(updated));
      setItems(updated);
    } else {
      const newItem = {
        id: Date.now().toString(),
        description: formData.description,
        unitPrice: parseFloat(formData.unitPrice),
        hsn: formData.hsn,
      };
      const updated = [...items, newItem];
      localStorage.setItem('items', JSON.stringify(updated));
      setItems(updated);
    }
    closeModal();
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({ description: '', unitPrice: '', hsn: '' });
    setEditingId(null);
    setCurrentPage(1);
  };

  const handleDeleteItem = (id) => {
    if (confirm('Are you sure you want to delete this item?')) {
      const updated = items.filter(item => item.id !== id);
      localStorage.setItem('items', JSON.stringify(updated));
      setItems(updated);
    }
  };

  const handleOpenAddModal = () => {
    setEditingId(null);
    setFormData({ description: '', unitPrice: '', hsn: '' });
    setShowModal(true);
  };

  const handleOpenEditModal = (item) => {
    setEditingId(item.id);
    setFormData({ description: item.description, unitPrice: item.unitPrice.toString(), hsn: item.hsn || '' });
    setShowModal(true);
  };

  // Filter items
  const filtered = items.filter(item =>
    item.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filtered.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  return (
    <div style={{ padding: '32px', background: '#f9fafb', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#111827', marginBottom: '8px' }}>
          Manage Items
        </h1>
        <p style={{ color: '#6b7280', marginBottom: '24px' }}>
          Create and manage your product/service items used in Invoice Proforma and invoices.
        </p>

        {/* Action Button */}
        <button
          onClick={handleOpenAddModal}
          style={{
            padding: '10px 16px',
            background: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <Plus size={16} />
          Add New Item
        </button>
      </div>

      {/* Main Card */}
      <div style={{
        background: 'white',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        overflow: 'hidden',
      }}>
        {/* Search */}
        <div style={{ padding: '24px', borderBottom: '1px solid #e5e7eb' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: '#f3f4f6',
            padding: '8px 12px',
            borderRadius: '6px',
          }}>
            <Search size={18} style={{ color: '#9ca3af', marginRight: '8px' }} />
            <input
              type="text"
              placeholder="Search items by name..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              style={{
                border: 'none',
                background: 'transparent',
                fontSize: '14px',
                flex: 1,
                outline: 'none',
              }}
            />
          </div>
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <div style={{ padding: '60px 20px', textAlign: 'center' }}>
            <p style={{ color: '#6b7280', fontSize: '14px' }}>
              No items found. Click "Add New Item" to create your first item.
            </p>
          </div>
        ) : (
          <>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#2563eb', borderBottom: '2px solid #2563eb' }}>
                    <th style={{ padding: '14px 16px', textAlign: 'left', fontSize: '11px', fontWeight: '700', color: 'white', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Item Name
                    </th>
                    <th style={{ padding: '14px 16px', textAlign: 'center', fontSize: '11px', fontWeight: '700', color: 'white', textTransform: 'uppercase', letterSpacing: '0.5px', width: '100px' }}>
                      HSN
                    </th>
                    <th style={{ padding: '14px 16px', textAlign: 'right', fontSize: '11px', fontWeight: '700', color: 'white', textTransform: 'uppercase', letterSpacing: '0.5px', width: '120px' }}>
                      Unit Price
                    </th>
                    <th style={{ padding: '14px 16px', textAlign: 'center', fontSize: '11px', fontWeight: '700', color: 'white', textTransform: 'uppercase', letterSpacing: '0.5px', width: '140px' }}>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedItems.map((item, index) => (
                    <tr key={item.id} style={{
                      borderBottom: '1px solid #e5e7eb',
                      background: index % 2 === 0 ? 'white' : '#f9fafb',
                      transition: 'background-color 0.2s',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f0f4ff'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? 'white' : '#f9fafb'}
                    >
                      <td style={{ padding: '12px 16px', fontSize: '14px', fontWeight: '500', color: '#111827' }}>
                        {item.description}
                      </td>
                      <td style={{ padding: '12px 16px', textAlign: 'center', fontSize: '14px', fontWeight: '500', color: '#6b7280', width: '100px' }}>
                        {item.hsn || '-'}
                      </td>
                      <td style={{ padding: '12px 16px', textAlign: 'right', fontSize: '14px', fontWeight: '600', color: '#2563eb', width: '120px' }}>
                        ₹{item.unitPrice.toFixed(2)}
                      </td>
                      <td style={{ padding: '12px 16px', textAlign: 'center', width: '140px' }}>
                        <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                          <button
                            onClick={() => handleOpenEditModal(item)}
                            style={{
                              padding: '6px 12px',
                              background: '#e0e7ff',
                              border: 'none',
                              borderRadius: '5px',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              fontSize: '12px',
                              color: '#2563eb',
                              fontWeight: '600',
                              transition: 'all 0.2s',
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = '#2563eb';
                              e.currentTarget.style.color = 'white';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = '#e0e7ff';
                              e.currentTarget.style.color = '#2563eb';
                            }}
                          >
                            <Edit2 size={13} />
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteItem(item.id)}
                            style={{
                              padding: '6px 12px',
                              background: '#fee2e2',
                              border: 'none',
                              borderRadius: '5px',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              fontSize: '12px',
                              color: '#dc2626',
                              fontWeight: '600',
                              transition: 'all 0.2s',
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = '#dc2626';
                              e.currentTarget.style.color = 'white';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = '#fee2e2';
                              e.currentTarget.style.color = '#dc2626';
                            }}
                          >
                            <Trash2 size={13} />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{
                padding: '16px 24px',
                borderTop: '1px solid #e5e7eb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '14px',
                color: '#6b7280',
              }}>
                <div>
                  Showing {startIdx + 1} to {Math.min(startIdx + ITEMS_PER_PAGE, filtered.length)} of {filtered.length} items
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    style={{
                      padding: '6px 12px',
                      background: currentPage === 1 ? '#e5e7eb' : '#d1d5db',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: currentPage === 1 ? 'default' : 'pointer',
                      fontSize: '12px',
                      fontWeight: '500',
                      color: '#6b7280',
                    }}
                  >
                    Previous
                  </button>

                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        style={{
                          padding: '6px 10px',
                          background: pageNum === currentPage ? '#2563eb' : '#f3f4f6',
                          color: pageNum === currentPage ? 'white' : '#6b7280',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '12px',
                          fontWeight: '500',
                        }}
                      >
                        {pageNum}
                      </button>
                    );
                  })}

                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    style={{
                      padding: '6px 12px',
                      background: currentPage === totalPages ? '#e5e7eb' : '#d1d5db',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: currentPage === totalPages ? 'default' : 'pointer',
                      fontSize: '12px',
                      fontWeight: '500',
                      color: '#6b7280',
                    }}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
        }}>
          <div style={{
            background: 'white',
            borderRadius: '8px',
            padding: '32px',
            maxWidth: '450px',
            width: '90%',
            boxShadow: '0 20px 25px rgba(0,0,0,0.15)',
          }}>
            <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#111827', margin: 0, marginBottom: '24px' }}>
              {editingId ? 'Edit Item' : 'Add New Item'}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
                  Item Description
                </label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="e.g., Urea, Chlorine, Sand Filter"
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    fontSize: '14px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    boxSizing: 'border-box',
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
                  Unit Price (₹)
                </label>
                <input
                  type="number"
                  value={formData.unitPrice}
                  onChange={(e) => setFormData({ ...formData, unitPrice: e.target.value })}
                  placeholder="0.00"
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    fontSize: '14px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    boxSizing: 'border-box',
                    outline: 'none',
                  }}
                  min="0"
                  step="0.01"
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#374151', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
                  HSN Number
                </label>
                <input
                  type="text"
                  value={formData.hsn}
                  onChange={(e) => setFormData({ ...formData, hsn: e.target.value })}
                  placeholder="e.g., 3802"
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    fontSize: '14px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    boxSizing: 'border-box',
                    outline: 'none',
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={handleAddItem}
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  background: '#2563eb',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                {editingId ? 'Update Item' : 'Add Item'}
              </button>
              <button
                onClick={closeModal}
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  background: '#e5e7eb',
                  color: '#374151',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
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

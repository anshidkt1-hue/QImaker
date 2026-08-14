import { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import clientStorage from '../utils/clientStorage';

export default function ClientForm({ clientId = null, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    gstNumber: '',
    city: '',
    state: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (clientId) {
      const client = clientStorage.getById(clientId);
      if (client) {
        setFormData(client);
      }
    }
  }, [clientId]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Client name is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      if (clientId) {
        clientStorage.update(clientId, formData);
      } else {
        clientStorage.add(formData);
      }
      onSave();
    } catch (error) {
      alert('Error saving client: ' + error.message);
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {clientId ? 'Edit Client' : 'Add New Client'}
          </h1>
          <p className="text-gray-600">
            {clientId ? 'Update client information' : 'Add a new client to your database'}
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="w-6 h-6 text-gray-600" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="max-w-2xl">
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-bold text-gray-900">Client Information</h2>
          </div>

          <div className="card-body space-y-6">
            {/* Name */}
            <div className="form-group">
              <label className="form-label">Client Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Company or Individual Name"
                className={`input-field ${errors.name ? 'border-red-500' : ''}`}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            {/* Email and Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="client@example.com"
                  className="input-field"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 123-4567"
                  className={`input-field ${errors.phone ? 'border-red-500' : ''}`}
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>
            </div>

            {/* Address */}
            <div className="form-group">
              <label className="form-label">Address *</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Street address, city, state, zip"
                className={`input-field resize-none ${errors.address ? 'border-red-500' : ''}`}
                rows="3"
              />
              {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
            </div>

            {/* City and State */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City"
                  className="input-field"
                />
              </div>
              <div className="form-group">
                <label className="form-label">State</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="State or Province"
                  className="input-field"
                />
              </div>
            </div>

            {/* GST Number */}
            <div className="form-group">
              <label className="form-label">GST Number</label>
              <input
                type="text"
                name="gstNumber"
                value={formData.gstNumber}
                onChange={handleChange}
                placeholder="GST123456789"
                className="input-field"
              />
              <p className="text-xs text-gray-500 mt-1">Optional: GST identification number</p>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="card-footer flex gap-4">
            <button
              type="submit"
              className="flex-1 btn btn-primary flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              {clientId ? 'Update Client' : 'Add Client'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import storage from '../utils/storage';

export default function Settings({ onClose, onSave }) {
  const [settings, setSettings] = useState(storage.settings.get());
  const [logoPreview, setLogoPreview] = useState(settings.logo);

  const handleFieldChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result;
        setSettings(prev => ({
          ...prev,
          logo: base64,
        }));
        setLogoPreview(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    try {
      storage.settings.save(settings);
      alert('Settings saved successfully!');
      onSave();
    } catch (error) {
      alert('Error saving settings: ' + error.message);
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
          <p className="text-gray-600">Manage your business information and preferences</p>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="w-6 h-6 text-gray-600" />
        </button>
      </div>

      <div className="max-w-2xl">
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-bold text-gray-900">Business Information</h2>
          </div>

          <div className="card-body space-y-6">
            {/* Logo Section */}
            <div>
              <label className="form-label">Business Logo</label>
              <div className="flex gap-6">
                <div className="flex-1">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="input-field"
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Upload a logo image (PNG, JPG, SVG). Max 2MB.
                  </p>
                </div>
                {logoPreview && (
                  <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center border border-gray-200">
                    <img
                      src={logoPreview}
                      alt="Logo preview"
                      className="max-w-full max-h-full"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Business Details */}
            <div className="grid grid-cols-1 gap-4">
              <div className="form-group">
                <label className="form-label">Business Name *</label>
                <input
                  type="text"
                  value={settings.businessName}
                  onChange={(e) => handleFieldChange('businessName', e.target.value)}
                  placeholder="Your Business Name"
                  className="input-field"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Business Email *</label>
                <input
                  type="email"
                  value={settings.businessEmail}
                  onChange={(e) => handleFieldChange('businessEmail', e.target.value)}
                  placeholder="info@yourbusiness.com"
                  className="input-field"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Business Phone *</label>
                <input
                  type="tel"
                  value={settings.businessPhone}
                  onChange={(e) => handleFieldChange('businessPhone', e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  className="input-field"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Business Address *</label>
                <textarea
                  value={settings.businessAddress}
                  onChange={(e) => handleFieldChange('businessAddress', e.target.value)}
                  placeholder="123 Business Street, City, State ZIP"
                  className="input-field resize-none"
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Tax ID / VAT Number</label>
                <input
                  type="text"
                  value={settings.taxId}
                  onChange={(e) => handleFieldChange('taxId', e.target.value)}
                  placeholder="TAX123456789"
                  className="input-field"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Currency</label>
                <select
                  value={settings.currency}
                  onChange={(e) => handleFieldChange('currency', e.target.value)}
                  className="input-field"
                >
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                  <option value="AUD">AUD - Australian Dollar</option>
                  <option value="CAD">CAD - Canadian Dollar</option>
                  <option value="INR">INR - Indian Rupee</option>
                  <option value="JPY">JPY - Japanese Yen</option>
                  <option value="SGD">SGD - Singapore Dollar</option>
                </select>
              </div>
            </div>

            {/* Document Prefixes */}
            <div className="border-t pt-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Document Numbering</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Invoice Proforma Prefix</label>
                  <input
                    type="text"
                    value={settings.quotationPrefix}
                    onChange={(e) => handleFieldChange('quotationPrefix', e.target.value)}
                    placeholder="IP"
                    className="input-field"
                    maxLength="5"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Example: {settings.quotationPrefix}-2024-001
                  </p>
                </div>

                <div className="form-group">
                  <label className="form-label">Invoice Prefix</label>
                  <input
                    type="text"
                    value={settings.invoicePrefix}
                    onChange={(e) => handleFieldChange('invoicePrefix', e.target.value)}
                    placeholder="INV"
                    className="input-field"
                    maxLength="5"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Example: {settings.invoicePrefix}-2024-001
                  </p>
                </div>
              </div>
            </div>

            {/* Bank Details */}
            <div className="border-t pt-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Bank Details</h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="form-group">
                  <label className="form-label">Bank Name</label>
                  <input
                    type="text"
                    value={settings.bankName || ''}
                    onChange={(e) => handleFieldChange('bankName', e.target.value)}
                    placeholder="Bank Name"
                    className="input-field"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Account Number</label>
                  <input
                    type="text"
                    value={settings.accountNumber || ''}
                    onChange={(e) => handleFieldChange('accountNumber', e.target.value)}
                    placeholder="Account Number"
                    className="input-field"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">IFSC Code</label>
                  <input
                    type="text"
                    value={settings.ifscCode || ''}
                    onChange={(e) => handleFieldChange('ifscCode', e.target.value)}
                    placeholder="IFSC CODE"
                    className="input-field"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Branch Name</label>
                  <input
                    type="text"
                    value={settings.branchName || ''}
                    onChange={(e) => handleFieldChange('branchName', e.target.value)}
                    placeholder="Branch Name"
                    className="input-field"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="card-footer flex gap-4">
            <button
              onClick={handleSave}
              className="flex-1 btn btn-primary flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save Settings
            </button>
            <button
              onClick={onClose}
              className="flex-1 btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">💡 Tip</h4>
          <p className="text-sm text-blue-800">
            These settings will be automatically populated in all new Invoice Proforma and invoices you create. You can always modify individual documents as needed.
          </p>
        </div>
      </div>
    </div>
  );
}

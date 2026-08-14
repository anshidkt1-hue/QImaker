import { BarChart3, FileText, Settings as SettingsIcon, Package, Users } from 'lucide-react';

export default function Navigation({ currentPage, onNavigate }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'quotations-list', label: 'Invoice Proforma', icon: FileText },
    { id: 'invoices-list', label: 'Invoices', icon: FileText },
    { id: 'items', label: 'Manage Items', icon: Package },
  ];

  return (
    <nav className="w-56 bg-white border-r border-gray-200 h-screen flex flex-col overflow-y-auto">
      {/* Logo Section */}
      <div className="px-6 py-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">QImaker</h1>
            <p className="text-xs text-gray-500">Quotations & Invoices</p>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 px-3 py-4">
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-50 text-blue-600 font-medium'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Settings at bottom */}
      <div className="px-3 py-4 border-t border-gray-200">
        <button
          onClick={() => onNavigate('settings')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
            currentPage === 'settings'
              ? 'bg-blue-50 text-blue-600 font-medium'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <SettingsIcon className="w-5 h-5 flex-shrink-0" />
          <span>Settings</span>
        </button>
      </div>

    </nav>
  );
}

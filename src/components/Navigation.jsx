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
    <nav className="w-full bg-white border-r border-gray-200 h-screen flex flex-col overflow-y-auto">
      {/* Logo Section */}
      <div className="px-4 md:px-6 py-4 md:py-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 md:w-10 h-8 md:h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <FileText className="w-5 md:w-6 h-5 md:h-6 text-white" />
          </div>
          <div className="min-w-0">
            <h1 className="text-base md:text-lg font-bold text-gray-900 truncate">QImaker</h1>
            <p className="text-xs text-gray-500 truncate">Quotations & Invoices</p>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 px-2 md:px-3 py-3 md:py-4">
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center space-x-3 px-3 md:px-4 py-2 md:py-3 rounded-lg transition-all duration-200 text-sm md:text-base ${
                  isActive
                    ? 'bg-blue-50 text-blue-600 font-medium'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Settings at bottom */}
      <div className="px-2 md:px-3 py-3 md:py-4 border-t border-gray-200">
        <button
          onClick={() => onNavigate('settings')}
          className={`w-full flex items-center space-x-3 px-3 md:px-4 py-2 md:py-3 rounded-lg transition-all duration-200 text-sm md:text-base ${
            currentPage === 'settings'
              ? 'bg-blue-50 text-blue-600 font-medium'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <SettingsIcon className="w-5 h-5 flex-shrink-0" />
          <span className="truncate">Settings</span>
        </button>
      </div>

    </nav>
  );
}

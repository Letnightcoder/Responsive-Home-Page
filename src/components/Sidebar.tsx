import React from 'react';
import { X, Home, Package, Info, Mail, Settings } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:hidden ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center">
          <div className="h-8 w-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          <span className="ml-2 text-xl font-bold text-gray-900">StoreFront</span>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-md hover:bg-gray-100 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="mt-6">
        <div className="px-4 space-y-2">
          <a
            href="#"
            className="flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors group"
          >
            <Home className="h-5 w-5 mr-3 text-gray-400 group-hover:text-blue-700" />
            Home
          </a>
          <a
            href="#"
            className="flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors group"
          >
            <Package className="h-5 w-5 mr-3 text-gray-400 group-hover:text-blue-700" />
            Products
          </a>
          <a
            href="#"
            className="flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors group"
          >
            <Info className="h-5 w-5 mr-3 text-gray-400 group-hover:text-blue-700" />
            About
          </a>
          <a
            href="#"
            className="flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors group"
          >
            <Mail className="h-5 w-5 mr-3 text-gray-400 group-hover:text-blue-700" />
            Contact
          </a>
          <a
            href="#"
            className="flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors group"
          >
            <Settings className="h-5 w-5 mr-3 text-gray-400 group-hover:text-blue-700" />
            Settings
          </a>
        </div>
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
        <div className="text-center text-sm text-gray-500">
          © 2025 StoreFront
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
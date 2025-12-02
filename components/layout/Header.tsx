import React from 'react';
import { Search, User, Menu } from 'lucide-react';

const Header: React.FC = () => {
  const accommodationTypes = ["Rooms", "Mansion", "Countryside", "Castles", "Villas", "Cabins"];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        {/* Top Row */}
        <div className="flex items-center justify-between mb-4">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg"></div>
            <span className="text-2xl font-bold text-gray-800">LuxStay</span>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search destinations, properties, or amenities..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <button className="hidden md:block text-gray-600 hover:text-gray-900 font-medium">
              List your property
            </button>
            <button className="flex items-center space-x-2 border border-gray-300 px-4 py-2 rounded-full hover:bg-gray-50">
              <Menu className="w-5 h-5" />
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Accommodation Types */}
        <div className="flex items-center space-x-6 overflow-x-auto pb-2">
          {accommodationTypes.map((type) => (
            <button
              key={type}
              className="text-gray-600 hover:text-gray-900 whitespace-nowrap font-medium"
            >
              {type}
            </button>
          ))}
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mt-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search destinations, properties..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
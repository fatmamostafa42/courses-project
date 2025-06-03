import React from "react";
import { Menu } from "lucide-react";

const Header = ({ onMenuClick }) => {
  return (
    <header className="bg-white shadow-md px-4 py-3 flex items-center justify-between md:justify-end">
      <button className="md:hidden text-gray-700" onClick={onMenuClick}>
        <Menu className="w-6 h-6" />
      </button>
      <div className="flex items-center space-x-4">
        <button className="text-gray-600 hover:text-gray-800">
          Notifications
        </button>
        <div className="w-8 h-8 bg-gray-300 rounded-full" />
      </div>
    </header>
  );
};

export default Header;

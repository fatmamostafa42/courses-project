import React from "react";
import { Link } from "react-router-dom";

const SideBar = ({ isOpen, onClose }) => {
  return (
    <div
      className={`fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-md p-4 transform transition-transform duration-300 md:static md:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between md:hidden mb-4">
        <h2 className="text-xl font-bold">Courses</h2>
        <button onClick={onClose} className="text-gray-600">
          ✕
        </button>
      </div>
      <h2 className="text-xl font-bold mb-4 hidden md:block">Courses</h2>
      <nav className="space-y-2">
        <Link
          to="/admin/dashboard"
          className="block px-2 py-1 text-gray-700 hover:bg-gray-200 rounded"
        >
          Dashboard
        </Link>
        <Link
          to="/admin/courses"
          className="block px-2 py-1 text-gray-700 hover:bg-gray-200 rounded"
        >
          Courses
        </Link> 

        <Link
          to="/admin/instructors"
          className="block px-2 py-1 text-gray-700 hover:bg-gray-200 rounded"
        >
          Instructors
        </Link>

        <Link
          href="#"
          className="block px-2 py-1 text-gray-700 hover:bg-gray-200 rounded"
        >
          Settings
        </Link>
      </nav>
    </div>
  );
};

export default SideBar;

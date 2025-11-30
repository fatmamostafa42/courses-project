import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import SideBar from "../SideBar/SideBar";
import Header from "../Header/Header";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div>
      <div className="flex min-h-screen bg-gray-100">
        <SideBar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex flex-col flex-1 overflow-hidden z-100">
          <Header onMenuClick={() => setSidebarOpen(true)} />
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;

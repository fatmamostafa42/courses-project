import React from "react";

const Badge = ({ children, color = "bg-blue-100 text-blue-800" }) => (
  <span className={`px-3 py-1 text-xs font-medium rounded-full ${color}`}>
    {children}
  </span>
);

export default Badge;

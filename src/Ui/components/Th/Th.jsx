import React from "react";
const Th = ({ children }) => (
  <th
    scope="col"
    className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider"
  >
    {children}
  </th>
);

export default Th;

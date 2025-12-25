import React from "react";

function DashboardCard({ cardTitle, cardIcon, cardNumbers, cardText }) {
  return (
    <div className="w-xs border rounded-3xl shadow-sm border-zinc-100 p-4">

      <div className="flex justify-between">
        <h2 className="m-2 ">{cardTitle}</h2>
        <span className="m-2 text-2xl">{cardIcon}</span>
      </div>

      <p className="text-3xl mt-8 ms-2">{cardNumbers}</p>
      <p className="text-md ms-2 my-4">{cardText}</p>
    </div>
  );
}

export default DashboardCard;

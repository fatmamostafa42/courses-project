import React from "react";
function ProgressBar({ value = 0, max = 100, color = "bg-blue-600" , percentage }) {
  const percent = Math.min(Math.max((value / max) * 100, 0), 100);


  return (
    <div className="flex "> 
    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden mt-0.5">

      <div
        className={`${color} h-3 transition-all duration-500`}
        style={{ width: `${percent}%` }}
      >
      </div>

    </div>
    <span className="ms-2">{percentage}</span>
    </div>
  );
}

export default ProgressBar



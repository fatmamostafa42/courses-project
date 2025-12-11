import React from "react";

const ConfirmAction = ({ title, message, action, onConfirm, onCancel }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-gray-700">{message}</p>

      <div className="flex justify-end gap-3">
        <button
          className="px-4 py-2 border rounded cursor-pointer"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          className="px-4 py-2 bg-red-600 text-white rounded cursor-pointer hover:bg-red-800"
          onClick={onConfirm}
        >
          {action}
        </button>
      </div>
    </div>
  );
};

export default ConfirmAction;

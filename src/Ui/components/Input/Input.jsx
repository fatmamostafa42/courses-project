import React from "react";


const Input = ({ name, type, placeholder, register, validation, errors }) => {
  return (
    <div className="mb-4">
      <input
        id={name}
        type={type}
        placeholder={placeholder}
        {...register(name, validation)}
        className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${
          errors?.[name]
            ? "border-red-500 focus:ring-red-300"
            : "border-gray-300 focus:ring-indigo-300"
        }`}
      />
      {errors?.[name] && (
        <p className="text-red-500 text-sm mt-1">{errors[name].message}</p>
      )}
    </div>
  );
};

export default Input;

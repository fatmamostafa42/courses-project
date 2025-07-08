import React from "react";

const Input = ({
  label,
  name,
  type,
  placeholder,
  register,
  validation,
  errors,
}) => {
  return (
    <div className="w-full mt-4">
      {label && (
        <label className="block mb-1 font-medium text-sm text-gray-700">
          {label}
        </label>
      )}
      <input
        {...register(name, validation)}
        type={type}
        placeholder={placeholder || label}
        className={`w-full px-4 py-3 rounded-lg bg-gray-100 border border-gray-300 placeholder-gray-500 text-sm focus:outline-none focus:border-teal-500 focus:bg-white`}
      />
      {errors?.[name] && (
        <p className="text-red-500 text-sm mt-1">
          {errors[name].message || "This field is required."}
        </p>
      )}
    </div>
  );
};

export default Input;

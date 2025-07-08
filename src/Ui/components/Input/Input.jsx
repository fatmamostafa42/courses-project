import React from "react";
import useLogin from "../../../Modules/hooks/useLogin";

const Input = ({ label, message, register, errors,pattern }) => {
  return (
    <div>
      <label
        htmlFor={label}
        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
      >
        {label}
      </label>
      <input
        type={label}
        id={label}
        {...register(label, {
          required: message,pattern: pattern,
        })}
        className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
      />
      <div
        className={
          errors[label]
            ? "p-4 mb-4 text-sm mt-3 text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400"
            : ""
        }
        role="alert"
      >
        {errors[label]?.message}
      </div>
    </div>
  );
};

export default Input;

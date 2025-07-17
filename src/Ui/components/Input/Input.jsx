import React from "react";
import useLogin from "../../../Modules/hooks/useLogin";

//const Input = ({ label, message, register, errors,pattern }) => {

// those parameters we destructure it from the object,
// this object is created automatically in React behind the scene
// we name those parameters, should be same name when we call the component
const Input = ({ label, message, register, errors, type }) => {
  return (
    <div>
      {/* 1- label */}
      <label
        htmlFor={label}
        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
      >
        {label}
      </label>

      {/* 2- input */}
      {/* we got register from react hook form , we import useForm in parent component not here, like register or login */}
      <input
        type={type}
        id={label}
        {...register(label, {
          required: message,
        })}
        //  automatic name instead of static one "username",   options
        {...register(label, { required: message })}
        className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
      />

      {/* 3- div for errors */}
      {/* this div is for error message  */}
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

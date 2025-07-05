import React, { useState } from "react";
import Input from "../../../../Ui/components/Input/Input";
import useForgetPassword from "../../../hooks/useForgetPassword";
const ForgetPassword = () => {
  const [email, setEmail] = useState("");
  
  const { handleSubmit, isDirty, isValid,pattern, onSubmit, register, errors } =
  useForgetPassword();
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4">Forgot Password</h2>
        <Input
          className="w-full mb-4 p-2 border border-gray-300 rounded"
                label={"email"}
                message={"Email is required"}
          register={register}
          placeholder="Enter your email"
          errors={errors}
          pattern={pattern}
              />
        <button
          type="submit"
          className="w-full mt-3 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
        >
          Send Reset Link
        </button>
      </form>
    </div>
  );
};

export default ForgetPassword;

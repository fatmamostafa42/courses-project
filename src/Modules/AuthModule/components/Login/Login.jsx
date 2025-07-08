import React from "react";
import useLogin from "../../../hooks/useLogin";
import Input from "../../../../Ui/components/Input/Input";
import Header from "../../../../Ui/components/Header/Header";
import Links from "../../../../Ui/components/Links/Links";
import Button from "../../../../Ui/components/Button/Button";

const Login = () => {
  const { handleSubmit, isDirty, isValid, onSubmit, register, errors } =
    useLogin();

  return (
<div className="min-h-screen bg-gray-100 text-gray-900 flex justify-center">
  <div className="max-w-screen-xl m-0 sm:m-10 bg-white shadow sm:rounded-lg flex justify-center flex-1">
    <div className="lg:w-1/2 xl:w-5/12 p-6 sm:p-12">
      <div>
        <img src="logo.jpg" className="w-32 mx-auto" />
      </div>
      <div className="mt-12 flex flex-col items-center">
        <h1 className="text-2xl xl:text-3xl font-extrabold">
          Sign up
        </h1>
        <form className="w-full flex-1 mt-8" onSubmit={handleSubmit(onSubmit)}>
          <div className="mx-auto max-w-xs">
            <input className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white" type="email" placeholder="Email" />
            <input className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5" type="password" placeholder="Password" />
            <div className="text-sm mt-4">
            <a href="forget-password" className="font-semibold text-indigo-600 hover:text-indigo-500">Forgot password?</a>
          </div>
                <button className="mt-5 tracking-wide font-semibold bg-indigo-500 text-gray-100 w-full py-4 rounded-lg hover:bg-indigo-700 transition-all duration-300 ease-in-out flex items-center justify-center focus:shadow-outline focus:outline-none">
              <span className="ml-3">
                Sign Up
              </span>
            </button>
            <p className="mt-6 text-xs text-gray-600 text-center">
              I agree to abide by templatana's
              <a href="#" className="border-b border-gray-500 border-dotted">
                Terms of Service
              </a>
              and its
              <a href="#" className="border-b border-gray-500 border-dotted">
                Privacy Policy
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
    <div className="flex-1 bg-indigo-100 text-center hidden lg:flex">
      <div className="m-12 xl:m-16 w-full bg-contain bg-center bg-no-repeat" style={{backgroundImage: 'url("https://storage.googleapis.com/devitary-image-host.appspot.com/15848031292911696601-undraw_designer_life_w96d.svg")'}}>
      </div>
    </div>
  </div>
</div>

  );
};

export default Login;

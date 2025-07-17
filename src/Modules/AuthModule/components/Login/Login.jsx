import React from "react";
import useLogin from "../../../hooks/useLogin";
import Input from "../../../../Ui/components/Input/Input";
import Button from "../../../../Ui/components/Button/Button";
import Header from "../../../../Ui/components/Header/Header";
import {
  EmailValidation,
  PasswordValidation,
} from "../../../../utils/ValidationRules";

const Login = () => {
  const { handleSubmit, onSubmit, register, errors } = useLogin();

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 flex justify-center">
      <div className="max-w-screen-xl m-0 sm:m-10 bg-white shadow sm:rounded-lg flex justify-center flex-1">
        <div className="lg:w-1/2 xl:w-5/12 p-6 sm:p-12">
          <div>
            <img
              src="src/assets/images/weBloom-logo.jpg"
              alt="Logo"
              className="w-md mx-auto"
            />
          </div>
          <div className="mt-12 flex flex-col items-center">
            <Header title="Login to Your Account" />
            <div className="w-full flex-1 mt-8">
              <div className="mx-auto max-w-xs">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <Input
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    register={register}
                    validation={EmailValidation}
                    errors={errors}
                  />
                  <Input
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    register={register}
                    validation={PasswordValidation}
                    errors={errors}
                  />

                  <Button type="submit" buttonTitle="Sign In" />
                  <div className="text-sm m-4 space-y-1">
                    <a
                      href="/forgetpassword"
                      className=" font-semibold text-indigo-600 hover:text-indigo-500"
                    >
                      Forgot Password ?
                    </a>
                    <a
                      href="/changepassword"
                      className=" font-semibold text-indigo-600 hover:text-indigo-500"
                    >
                      Change Password ?
                    </a>
                    <a
                      href="/register"
                      className="  font-semibold text-indigo-600 hover:text-indigo-500"
                    >
                      Sign Up
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 bg-indigo-100 text-center hidden lg:flex">
          <div
            className="m-12 xl:m-16 w-full bg-contain bg-center bg-no-repeat"
            style={{
              backgroundImage:
                'url("https://storage.googleapis.com/devitary-image-host.appspot.com/15848031292911696601-undraw_designer_life_w96d.svg")',
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Login;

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


<div className="min-h-screen bg-gray-100 text-gray-900 flex justify-center">
  <div className="max-w-screen-xl m-0 sm:m-10 bg-white shadow sm:rounded-lg flex justify-center flex-1">
    <div className="lg:w-1/2 xl:w-5/12 p-6 sm:p-12">
      <div>
        <img src="logo.jpg" className="w-32 mx-auto" />

    <section className="bg-gray-50 dark:bg-gray-900">
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
        <a
          href="#"
          className="flex items-center mb-6 text-2xl font-semibold text-gray-900 dark:text-white"
        >
          <img
            className="w-8 h-8 mr-2"
            src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
            alt="logo"
          />
          Flowbite
        </a>
        <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
            <Header title={"Sign in to your account"} />
            <form
              className="space-y-4 md:space-y-6"
              onSubmit={handleSubmit(onSubmit)}
            >
              <Input
                type="text"
                label={"username"}
                message={"Email is required"}
                register={register}
                errors={errors}
              />
              <Input
                label={"password"}
                message={"password is required"}
                register={register}
                errors={errors}
              />
              <Button type={"submit"} buttonTitle={"sign in"} />
              <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                Don’t have an account yet?{" "}
                <Links to={"/register"} link={"Sign up"} />
              </p>
            </form>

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
=======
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
</section>

    </div>
    <div className="flex-1 bg-indigo-100 text-center hidden lg:flex">
      <div className="m-12 xl:m-16 w-full bg-contain bg-center bg-no-repeat" style={{backgroundImage: 'url("https://storage.googleapis.com/devitary-image-host.appspot.com/15848031292911696601-undraw_designer_life_w96d.svg")'}}>
      </div>
    </div>
  </div>
</div>
</div>
  );
};

export default Login;

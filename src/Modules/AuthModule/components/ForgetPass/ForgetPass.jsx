
import React from "react";
import Input from "../../../../Ui/components/Input/Input";
import Button from "../../../../Ui/components/Button/Button";
import useForgetPassword from "../../../hooks/useForgetPassword";
import Header from "../../../../Ui/components/Header/Header";
import Logo from "../../../../assets/weBloom.png";
import { EmailValidation } from "../../../../utils/ValidationRules";

const ForgetPassword = () => {
  const { handleSubmit, onSubmit, register, errors } = useForgetPassword();

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 flex justify-center">
      <div className="max-w-screen-md m-0 sm:m-10 bg-white shadow sm:rounded-lg flex justify-center flex-1">
        <div className="w-full p-6 sm:p-12 lg:w-1/2 xl:w-5/12">
          <div className="flex justify-center">
            <img src={Logo} alt="Logo" className="w-32 mx-auto" />
          </div>

          <div className="mt-12 flex flex-col items-center">
            <Header title="Forgot Your Password?" />
            <div className="w-full flex-1 mt-8">
              <div className="mx-auto max-w-xs">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <Input
                    name="email"
                    type="email"
                    label="Email"
                    placeholder="Enter your email"
                    className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
                    register={register}
                    validation={EmailValidation}
                    errors={errors}
                  />

                  <Button
                    type="submit"
                    buttonTitle="Send Reset Link"
                    className="mt-5"
                  />
                  
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden lg:flex flex-1 bg-indigo-100 bg-cover bg-center bg-no-repeat">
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

export default ForgetPassword;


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
      </div>
    </section>
  );
};

export default Login;

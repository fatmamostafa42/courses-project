import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Button from "../../../../Ui/components/Button/Button";
import Input from "../../../../Ui/components/Input/Input";
import axios from "axios";
import { showError, showSuccess } from "../../../../utility/Toast";
import Header from "../../../../Ui/components/Header/Header";

const ResetPass = () => {
  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm({
    mode: "all",
  });


  // const submit = (data) => {
  //   console.log("Reset Password With : ", data);
  //   reset();
  // };
  const [loading, setLoading] = useState(false);

  const submit = async (data) => {
    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:1337/api/auth/reset-password",
        {
          code: data.otp,
          password: data.password,
          passwordConfirmation: data.confirmPassword,
        }
      );
      console.log(response.data);

      showSuccess("✅ Password reset successful!");
      reset();
    } catch (error) {
      const message =
        error.response?.data?.error?.message ||
        "Something went wrong. Please try again.";
      showError(`❌ ${message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 flex justify-center">
      <div className="max-w-screen-xl m-0 sm:m-10 bg-white shadow sm:rounded-lg flex justify-center flex-1">
        <div className="lg:w-1/2 xl:w-5/12 p-6 sm:p-12">
          <div>
            <img
              src="src\assets\images\weBloom-logo.jpg"
              className="w-md mx-auto"
            />
          </div>
          <div className="mt-12 flex flex-col items-center">
            <Header title={"Reset Your Password"} />
            <div className="w-full flex-1 mt-8">
              <div className="mx-auto max-w-xs">
                <form onSubmit={handleSubmit(submit)}>
                  <Input
                    name="otp"
                    type="text"
                    placeholder="OTP"
                    register={register}
                    validation={{
                      required: "OTP Code is required",
                      pattern: {
                        value: /^\d{8}$/,
                        message: "OTP must be exactly 8 digits",
                      },
                    }}
                    errors={errors}
                  />
                  <Input
                    name="password"
                    type="password"
                    placeholder="New Password"
                    register={register}
                    validation={{
                      required: "Password is required",
                      pattern: {
                        value:
                          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                        message:
                          "Password must be at least 8 characters and include uppercase, lowercase, number, and special character",
                      },
                    }}
                    errors={errors}
                  />
                  <Input
                    name="confirmPassword"
                    type="password"
                    placeholder=" Confirm New Password"
                    register={register}
                    validation={{
                      required: "Please confirm your password",
                      validate: (value) =>
                        value === getValues("password") ||
                        "Passwords do not match",
                    }}
                    errors={errors}
                  />

                  <Button
                    type="submit"
                    buttonTitle={loading ? "Resetting..." : "Reset Password"}
                    disabled={loading}
                  />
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
export default ResetPass;

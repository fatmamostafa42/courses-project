import React from "react";
import { useForm } from "react-hook-form";

const useLogin = () => {
  const {
    handleSubmit,
    register,
    formState: { errors, isDirty, isValid },
  } = useForm({
    mode: "onBlur",
  });

  const onSubmit = (data) => {
    console.log(data);
  };
  return {
    handleSubmit,
    register,
    errors,
    isDirty,
    isValid,
    onSubmit,
  };
};

export default useLogin;

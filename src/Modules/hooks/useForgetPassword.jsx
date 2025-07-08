import React from 'react'
import { useForm } from 'react-hook-form'
const useForgetPassword = () => {
    const {
        handleSubmit,
        register,
        formState: { errors, isDirty, isValid },
      } = useForm({
        mode: "onBlur",
      });
      const onSubmit = (data) => {
        console.log("Email to reset:", data.email);
    };
    const pattern={
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message:
          "Please enter a valid email! ",
      }
    return {
        handleSubmit,
        register,
        errors,
        pattern,
        isDirty,
        isValid,
        onSubmit,
      };
}

export default useForgetPassword
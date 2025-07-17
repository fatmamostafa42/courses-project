import React from 'react'
import { useForm } from 'react-hook-form'

import { useNavigate } from 'react-router-dom';
const useForgetPassword = () => {
  const navigate=useNavigate();

    const {
        handleSubmit,
        register,
        formState: { errors, isDirty, isValid },
      } = useForm({

        mode: "all",
      });
      const onSubmit = (data) => {
        console.log("Email to reset:", data.email);
        navigate("/resetpassword")

    };
    

    return {
        handleSubmit,
        register,
        errors,


        isDirty,
        isValid,
        onSubmit,
      };
}

export default useForgetPassword
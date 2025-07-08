import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import { showSuccessToast, showErrorToast } from "../../utilities/toastify.js";

const useRegister = () => {

  const navigate = useNavigate();

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({    mode: "onBlur",
}
  );

  const onSubmit = async (data) => {

    try {

      const response = await axios.post(
        "https://e-commerce-api-kmhw.vercel.app/api/register",
        data
      );

      showSuccessToast("Registered successfully!");

      navigate("/");
      console.log(response.data);

      
    } catch (e) {
      showErrorToast(e.response.data.message);

      console.log(e.response.data);
    }
  };

  return {
     onSubmit,
    handleSubmit,
    register,
    errors,
  };
};

export default useRegister;

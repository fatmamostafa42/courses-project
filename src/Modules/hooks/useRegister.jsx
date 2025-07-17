import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";


import toastifiaction from "../../utils/tostifiaction.js";


const useRegister = () => {

  const navigate = useNavigate();

  const {
    register,
    formState: { errors },
    handleSubmit,

  } = useForm({    mode: "all",

}
  );

  const onSubmit = async (data) => {

    try {

      const response = await axios.post(
        "https://e-commerce-api-kmhw.vercel.app/api/register",
        data
      );

      toastifiaction("Registered successfully!","green");


      navigate("/");
      console.log(response.data);

      
    } catch (e) {

      toastifiaction(e.response.data.message,"red");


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

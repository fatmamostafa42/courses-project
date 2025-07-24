import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import toastifiaction from "./../../utils/tostifiaction";
import { useNavigate } from "react-router-dom";

const usePostData = (url,method) => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    formState: { errors, isDirty, isValid },
    setValue,
  } = useForm({
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    try {
      const response = await axios({
        baseURL: url,
        method: method,
        data: data,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      toastifiaction("Course Added Successfully", "success");
      navigate("/admin/courses");
      console.log(response.data);
    } catch (e) {
      console.log(e);
    }
  };
  return {
    handleSubmit,
    register,
    errors,
    isDirty,
    isValid,
    onSubmit,
    setValue
  };
};

export default usePostData;

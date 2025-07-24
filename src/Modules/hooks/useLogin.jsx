import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import toastifaction from "../../utils/tostifiaction";

const useLogin = () => {
  const {
    handleSubmit,
    register,
    formState: { errors, isDirty, isValid },
  } = useForm({
    mode: "onBlur",
  });

  const { saveLoginData, loginData } = useContext(AuthContext);
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const response = await axios({
        baseURL: "https://e-commerce-api-kmhw.vercel.app/api/login",
        method: "post",
        data: data,
      });
      console.log(response.data);
      const token = response.data.user.token;
      localStorage.setItem("token", token);
      saveLoginData();
      navigate("/admin/dashboard");
      toastifaction(response.data.msg, "success");
    } catch (e) {
      toastifaction(e.message, "error");
    }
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

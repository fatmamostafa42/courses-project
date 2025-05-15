import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useForm } from "react-hook-form";

const useLogin = () => {
  const {
    handleSubmit,
    register,
    formState: { errors, isDirty, isValid },
  } = useForm({
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    try {
      const response = await axios({
        baseURL: "https://dummyjson.com/user/login",
        method: "post",
        data: data,
      });
      console.log(response.data);
      const token = response.data.accessToken;
      const decoded = jwtDecode(token);
      console.log(decoded);
      localStorage.setItem("token", token);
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
  };
};

export default useLogin;

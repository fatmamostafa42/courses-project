import axios from 'axios';
import React from 'react'
import { useForm } from 'react-hook-form';

const usePostData = (url) => {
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
            baseURL: url,
            method: "post",
            data: data,
            headers: {
              Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InJmYXRoeTA5M0BnbWFpbC5jb20iLCJpZCI6IjY4M2FjMzA5OTJjYjQwNmNjMzhiYTg3ZSIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc0ODk3NDMxNiwiZXhwIjoxNzQ5MDYwNzE2fQ.CJJ0irdc50U2AGfAbankvSZgCU5vCNm9Ojn-L_DPJiE`,
            },
          });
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
      };
}

export default usePostData
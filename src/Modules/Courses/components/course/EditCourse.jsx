import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import InputCourse from "../../../../Ui/components/InputCourse/InputCourse";
import { useForm } from "react-hook-form";

function EditCourse() {
  const [singleCourse, setSingleCourse] = useState({});
  const Navigate = useNavigate()

  const { id } = useParams();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  let token = localStorage.getItem("token");

  const getSingleCourse = async () => {
    try {
      const response = await axios.get(
        `https://e-commerce-api-kmhw.vercel.app/api/products/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token} `,
            "Content-Type": "application/json",
          },
        }
      );
      console.log(response?.data);
      setSingleCourse(response?.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateCourse = async (data) => {
    try {
      const response = await axios.patch(
        `https://e-commerce-api-kmhw.vercel.app/api/products/${id}`,

        {
          title: data.title || singleCourse.title,
          price: data.price || singleCourse.price,
          description: data.description || singleCourse.description,
          category: data.category || singleCourse.category,
        },

        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      Navigate("/admin/courses")
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSingleCourse();
  }, []);

  return (
    <div className="py-10 px-4">
      <div className="w-full  bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Edit Course Details
        </h1>

        <form className="space-y-4" onSubmit={handleSubmit(updateCourse)}>
          <div>
            <label htmlFor={singleCourse.title}>Course Title:</label>
            <InputCourse
              id={singleCourse.title}
              type={"text"}
           defaultValue={singleCourse.title}
              {...register("title")}
            />
          </div>

          <div>
            <label htmlFor={singleCourse.price}>Course Price:</label>
            <InputCourse
              id={singleCourse.price}
              type={"text"}
             defaultValue={singleCourse.price}
              {...register("price")}
            />
          </div>

          <div>
            <label htmlFor={singleCourse.description}>Course Description:</label>
            <InputCourse
              id={singleCourse.description}
              type={"text"}
              defaultValue={singleCourse.description}
              {...register("description")}
            />
          </div>

          <div>
            <label htmlFor={singleCourse.category}>Course Category:</label>
            <InputCourse
              id={singleCourse.category}
              type={"text"}
              defaultValue={singleCourse.category}
              {...register("category")}
            />
          </div>

          <button
            type="submit"
            className="w-50 mt-6 bg-gray-900 hover:bg-gray-800 text-white py-2 rounded-lg font-medium transition duration-200 hover: cursor-pointer"
          >
            Update Course
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditCourse;

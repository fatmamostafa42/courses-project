import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useGetData from "../../../hooks/useGetData";
import axios from "axios";
import usePostData from "../../../hooks/usePostData";

const EditCourse = () => {
  const [course, setCourse] = useState({});
  const { id } = useParams();

  const { register, onSubmit, handleSubmit, setValue } = usePostData(
    `https://e-commerce-api-kmhw.vercel.app/api/products/${id}`,
    "patch"
  );

  const getSingleCourse = async () => {
    try {
      // axios(url, method)
      const response = await axios({
        baseURL: `https://e-commerce-api-kmhw.vercel.app/api/products/${id}`,
        method: "get",
      });
      const data = await response.data;
      setCourse(data);
      setValue("title", data?.title);
      setValue("price", data?.price);

      //from useState
    } catch (e) {
      console.log(e);
    }
  };
  useEffect(() => {
    getSingleCourse();
  }, []);

  return (
    <form className=" p-6  space-y-4 w-full" onSubmit={handleSubmit(onSubmit)}>
      <h2 className="text-xl font-bold text-gray-800">Edit New Course</h2>
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          name="title"
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
          {...register("title")}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Price</label>
        <input
          type="number"
          {...register("price")}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          name="description"
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
          rows="3"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Category
        </label>
        <input
          type="text"
          name="category"
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition"
      >
        Submit
      </button>
    </form>
  );
};

export default EditCourse;

import React from "react";
import usePostData from "../../../hooks/usePostData";

const AddCourses = () => {
  const { register, onSubmit, handleSubmit } = usePostData(
    "https://e-commerce-api-kmhw.vercel.app/api/products",
    "post"
  );
  return (
    <form className="p-6 space-y-4 w-full" onSubmit={handleSubmit(onSubmit)}>
      <h2 className="text-xl font-bold text-gray-800">Add New Course</h2>
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          name="title"
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
          required
          {...register("title")}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Price</label>
        <input
          type="number"
          name="price"
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
          required
          {...register("price")}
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
          {...register("description")}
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
          {...register("category")}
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

export default AddCourses;

import React, { useEffect, useState } from "react";
import axios from "axios";
import InputCourse from "../../../../Ui/components/InputCourse/InputCourse";
import Textarea from "../../../../Ui/components/Textarea/Textarea";
import { useForm } from "react-hook-form";
import toastifiaction from "../../../../utils/tostifiaction"

function AddCourse({ getAllCourses }) {
  const [isOpen, setIsOpen] = useState(false);

  let token = localStorage.getItem("token")

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const addCourse = async (
   { title,
    price,
    description,
    category,
    }
  ) => {
    try {
      const response = await axios.post(
        "https://e-commerce-api-kmhw.vercel.app/api/products",
        { 
          title: title,
          price: price,
          description: description,
          category: category,
          imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTVPxd_Lvz0h7X-r83t35ySydHW2inO6zFkg&s",
          color: [],
          
        },
        {
          headers: {
            Authorization:`Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log(response?.data);
      setIsOpen(false)
      toastifiaction("New Course has been added successfully", "success" )
      getAllCourses()
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <button
        onClick={() => setIsOpen(true)}
        type="button"
        className="block text-white bg-stone-700 hover:bg-stone-800 cursor-pointer
                  rounded-lg text-sm px-5 py-2.5 text-center"
               
      >
        + Add Course
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-center items-center bg-black/40 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative p-4 w-full max-w-md max-h-full"
>
            <div className="relative bg-white rounded-lg shadow-sm dark:bg-gray-700">
              {/* Header */}
              <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t border-gray-200 dark:border-gray-600">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Add new course
                </h3>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 
                             rounded-lg text-sm w-8 h-8 inline-flex justify-center items-center 
                             dark:hover:bg-gray-600 dark:hover:text-white"
                >
                  <svg
                    className="w-3 h-3"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 14 14"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M1 1l6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                    />
                  </svg>
                  <span className="sr-only">Close modal</span>
                </button>
              </div>

              {/* Body */}
              <div className="p-4 md:p-5">
                <form
                  onSubmit={handleSubmit(addCourse)}
                  className="space-y-4"
                  action="#"
                >
                  <label htmlFor="title">Title</label>
                  <InputCourse
                    id="title"
                    type={"text"}
                    placeholder={"Course Title"}
                    {...register("title", { required: "Title is required" })}
                  />

                  <label htmlFor="price">Price</label>
                  <InputCourse
                    id="price"
                    type={"number"}
                    placeholder={"Course Price"}
                    {...register("price", { required: "Price is required" })}
                  />

                  <p>Description</p>
                  <Textarea
                    id={"description"}
                    placeholder={"Course description"}
                    {...register("description", {
                      required: "Description is required",
                    })}
                  />

                  <label htmlFor="category">Category</label>
                  <InputCourse
                    id="category"
                    type={"text"}
                    placeholder={"Course Category"}
                    {...register("category", {
                      required: "Category is required",
                    })}
                  />
                  <button
                    type="submit"
                    className="w-full block text-white bg-stone-700 hover:bg-stone-800 cursor-pointer
                  rounded-lg text-sm px-5 py-2.5 text-center"
                  >
                    Add Course
                  </button>
                </form>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

export default AddCourse;

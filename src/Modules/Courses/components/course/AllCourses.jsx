import React, { useEffect, useState } from "react";
import SearchBar from "../../../../Ui/components/SearchBar/SearchBar";
import CourseCard from "../../../../Ui/components/CourseCard/CourseCard";
import frontendImage from "../../../../assets/2.png";
import axios from "axios";
import AddCourse from "./AddCourse";
import { InfinitySpin } from "react-loader-spinner";

function AllCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  let token = localStorage.getItem("token");

  const getAllCourses = async () => {
    try {
      const response = await axios.get(
        "https://e-commerce-api-kmhw.vercel.app/api/products",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log(response?.data?.data);
      setCourses(response?.data?.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteFn = async (deletedId) => {
    try {
      const response = await axios.delete(
        `https://e-commerce-api-kmhw.vercel.app/api/products/${deletedId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      setCourses((prevCourses) =>
        prevCourses.filter((course) => course._id !== deletedId)
      );

      console.log(response);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllCourses();
  }, []);

  return (
    <>
      {loading ? (
        <div className="flex items-center justify-center min-h-screen">
          <InfinitySpin width="200" color="#444" />
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row">
          <div className="flex-1 px-4 sm:px-6 lg:px-20">
            {/* Part 1 */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-10 gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl mb-2">Courses</h2>
                <p className="text-gray-600">
                  Manage and organize your course catalog
                </p>
              </div>
              <AddCourse getAllCourses={getAllCourses} />
            </div>

            {/* Part 2 */}

            <div className="mt-8">
              <SearchBar
                type={"text"}
                placeholder={"Search courses..."}
                style={
                  "w-7xl pl-10 pr-4 py-2  bg-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-stone-400 transition duration-200"
                }
              />
            </div>

            {/* Part 3 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-10">
              {courses?.map((course) => (
                <CourseCard
                  key={course._id}
                  id={course._id}
                  cardImage={frontendImage}
                  cardButton={"active"}
                  cardTitle={course.title}
                  cardDescription={course.description}
                  price={course.price}
                  category={course.category}
                  studentNumber={100}
                  lessons={8}
                  onDelete={deleteFn}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AllCourses;

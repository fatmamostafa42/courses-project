import React, { useEffect, useState } from "react";
import useGetData from "../../../hooks/useGetData";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Courses = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const [id, setId] = useState("");

  const { data, loading, error, getAllData } = useGetData(
    "https://e-commerce-api-kmhw.vercel.app/api/products?page=1"
  );

  const goToAddCourses = () => {
    navigate("/admin/add-courses");
  };

  const deleteCourse = (course) => {
    axios({
      method: "delete",
      baseURL: `https://e-commerce-api-kmhw.vercel.app/api/products/${course._id}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setId(course._id);
    getAllData();
  };
  useEffect(() => {
    getAllData();
  }, [id]);

  const goToEditCourse = (course) => {
    navigate(`/admin/edit-course/${course._id}`);
  };

  if (loading) return <p className="p-6">Loading courses...</p>;
  if (error) return <p className="p-6 text-red-500">Error loading courses.</p>;

  return (
    <div className="p-6 bg-gray-50">
      <button
        onClick={goToAddCourses}
        className="mb-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Add Course
      </button>

      <h1 className="text-2xl font-bold mb-6">Courses Table</h1>

      <div className="bg-white rounded-2xl shadow p-4">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="text-gray-500 text-sm">
                <th className="py-3 px-6 text-left">Course</th>
                <th className="py-3 px-6 text-left">Description</th>
                <th className="py-3 px-6 text-left">Price</th>
                <th className="py-3 px-6 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(Array.isArray(data) ? data : []).map((course, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  {/* Course Column */}
                  <td className="py-4 px-6 flex items-center space-x-4">
                    <img
                      src={course.image || "https://via.placeholder.com/40"}
                      alt={course.name || "Course"}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-gray-900">
                        {course.title || course.name}
                      </p>
                    </div>
                  </td>

                  {/* Description */}
                  <td className="py-4 px-6 text-gray-700">
                    {course.description || "No description"}
                  </td>

                  {/* Price */}
                  <td className="py-4 px-6 text-gray-900 font-medium">
                    ${course.price || "0.00"}
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-6 space-x-2">
                    <button
                      onClick={() => goToEditCourse(course)}
                      className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteCourse(course)}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Courses;

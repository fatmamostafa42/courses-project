import axios from "axios";
import React, { useEffect, useState } from "react";
import useGetData from "../../../hooks/useGetData";
import { useNavigate } from "react-router-dom";
import { use } from "react";

const Courses = () => {
  const dataWithTabs = [
    {
      tab: "FrontEnd",
      data: [{ title: "javaScript" }, { title: "React" }],
    },
    {
      tab: "BackEnd",
      data: [{ title: "Express" }, { title: "NodeJs" }],
    },
  ];
  const navigate = useNavigate();

  const { data } = useGetData("http://localhost:1337/api/courses");


  const goToAddCourses = () => {
    navigate("/admin/add-courses");
  };


  const [dataShowed,setDataShowed]=useState([])

  const showData = (course) => {
    console.log(course.tab);
    const filteredData = dataWithTabs.filter(
      (courseData) => courseData.tab === course.tab
    );
    setDataShowed(filteredData[0].data);
  };

  useEffect(()=>{
    const intialData = dataWithTabs.filter(
      (courseData) => courseData.tab === "FrontEnd"
    );
    console.log(intialData[0].data);
    setDataShowed(intialData[0].data);
    
  },[])

  console.log(data);
  

  return (
    <div className="overflow-x-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Courses</h2>
        <button
          onClick={() => goToAddCourses()}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
        >
          + Add Course
        </button>
      </div>
      {dataWithTabs.map((course, index) => (
        <div key={index} className="bg-amber-600 flex">
          <div onClick={() => showData(course)}>{course.tab}</div>
        </div>
      ))}
      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        <table className="min-w-full text-sm text-left text-gray-700">
          <thead className="bg-gray-100 text-xs uppercase text-gray-600">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Category</th>
              <th className="px-6 py-3">Price</th>
              <th className="px-6 py-3">Stock</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {dataShowed.map((product, index) => (
              <tr key={index} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4">{product.title}</td>
                <td className="px-6 py-4">{product.catgeory}</td>
                <td className="px-6 py-4">${product.price}</td>
                <td className="px-6 py-4">{product.stock}</td>
                <td className="px-6 py-4 text-center space-x-2">
                  <button className="text-white bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded text-xs">
                    Edit
                  </button>
                  <button className="text-white bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-xs">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Courses;

import axios from "axios";
import React, { useEffect, useState } from "react";
import useGetData from "../../../hooks/useGetData";

const Courses = () => {
 
  const { data } = useGetData(
    "https://e-commerce-api-kmhw.vercel.app/api/products"
  );

  console.log(data);
  
 

  return (
    <div className="overflow-x-auto p-4">
      {/* <table className="min-w-full bg-white rounded-xl shadow-md">
        <thead>
          <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
            <th className="py-3 px-6 text-left">Name</th>
            <th className="py-3 px-6 text-left">Category</th>
            <th className="py-3 px-6 text-left">Price</th>
            <th className="py-3 px-6 text-left">Stock</th>
            <th className="py-3 px-6 text-center">Actions</th>
          </tr>
        </thead>
        <tbody className="text-gray-700 text-sm">
          {data.map((product, index) => (
            <tr key={index} className="border-b hover:bg-gray-50">
              <td className="py-3 px-6 text-left">{product.name}</td>
              <td className="py-3 px-6 text-left">{product.category}</td>
              <td className="py-3 px-6 text-left">${product.price}</td>
              <td className="py-3 px-6 text-left">{product.stock}</td>
              <td className="py-3 px-6 text-center">
                <button className="text-indigo-500 hover:text-indigo-700 mr-2">
                  Edit
                </button>
                <button className="text-red-500 hover:text-red-700">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table> */}
    </div>
  );
};

export default Courses;

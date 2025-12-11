import React from "react";
import Badge from "../Badge/Badge";
import avatarImg from "../../../assets/images/user-avatar.jpg";

const InstructorRow = ({ instructor, onDelete }) => {
  return (
    <tr className="hover:bg-gray-50 transition">
      <td className="px-6 py-4 flex items-center gap-3">
        <img
          src={instructor.imageUrl[0] || avatarImg}
          alt={instructor.title}
          className="w-10 h-10 rounded-full"
        />
        <div>
          <p className="font-medium text-gray-900">{instructor.title}</p>
          <p className="text-sm text-gray-500">
            {instructor.title + "@mail.com"}
          </p>
        </div>
      </td>

      <td className="px-6 py-4 text-gray-800 font-medium text-sm">
        {instructor.category}
      </td>

      <td className="px-6 py-4">
        <div className="flex flex-wrap gap-2">
          {instructor.color.map((c, i) => (
            <Badge key={i}>{c}</Badge>
          ))}
        </div>
      </td>

      <td className="px-6 py-4">
        <Badge
          color={
            instructor.isActive
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }
        >
          {instructor.isActive ? "Active" : "Inactive"}
        </Badge>
      </td>

      <td className="px-6 py-4 text-sm font-medium space-x-3">
        <button className="text-blue-600 hover:text-blue-800 font-semibold cursor-pointer block mb-1">
          Edit
        </button>
        <button
          className="text-red-600 hover:text-red-800 font-semibold cursor-pointer block"
          onClick={onDelete}
        >
          Delete
        </button>
      </td>
    </tr>
  );
};
export default InstructorRow;

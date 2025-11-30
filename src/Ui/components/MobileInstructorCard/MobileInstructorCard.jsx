import React from "react";
import Badge from "../Badge/Badge";
import avatarImg from "../../../assets/images/user-avatar.jpg";

const MobileInstructorCard = ({ instructor, onDelete }) => (
  <div className="lg:hidden bg-white shadow-sm rounded-2xl p-5 border border-gray-200 space-y-3">
    <div className="flex items-center gap-4">
      <img
        src={instructor.imageUrl[0] || avatarImg}
        alt={instructor.title}
        className="w-14 h-14 rounded-full"
      />
      <div>
        <p className="text-lg font-semibold text-gray-800">{instructor.title}</p>
        <p className="text-sm text-gray-500">{instructor.title + "@mail.com"}</p>
      </div>
    </div>

    <p className="text-sm">
      <strong>Role:</strong> {instructor.category}
    </p>

    <div>
      <p className="text-sm font-medium text-gray-700 mb-1">Courses:</p>
      <div className="flex flex-wrap gap-2">
        {instructor.color.map((c, i) => (
          <Badge key={i}>{c}</Badge>
        ))}
      </div>
    </div>

    <div>
      <p className="text-sm font-medium text-gray-700 mb-1">Status:</p>
      <Badge
        color={
          instructor.isActive
            ? "bg-green-100 text-green-800"
            : "bg-red-100 text-red-800"
        }
      >
        {instructor.isActive ? "Active" : "Inactive"}
      </Badge>
    </div>

    <div className="flex gap-4 pt-2">
      <button className="text-blue-600 font-semibold cursor-pointer">Edit</button>
      <button className="text-red-600 font-semibold cursor-pointer" onClick={onDelete}>Delete</button>
    </div>
  </div>
);

export default MobileInstructorCard;

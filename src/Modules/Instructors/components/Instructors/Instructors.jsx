import React from "react";
import Th from "../../../../Ui/components/Th/Th";
import InstructorRow from "../../../../Ui/components/InstructorRow/InstructorRow";
import MobileInstructorCard from "../../../../Ui/components/MobileInstructorCard/MobileInstructorCard";

const Instructors = () => {
  const instructors = [
    {
      name: "Sara Lee",
      email: "sara.lee@example.com",
      avatar: "",
      role: "Senior Lecturer",
      courses: ["JavaScript Basics", "Advanced React", "Node.js"],
      status: "Active",
    },
    {
      name: "Ahmed Khaled",
      email: "ahmed.khaled@example.com",
      avatar: "https://i.pravatar.cc/150?img=33",
      role: "Course Instructor",
      courses: ["HTML5", "CSS3"],
      status: "Inactive",
    },
  ];

  return (
    <section className="max-w-7xl p-6 space-y-6 bg-gray-50">
      <header>
        <h2 className="text-2xl font-bold text-gray-800">Instructors</h2>
        <p className="text-gray-600">
          Manage all instructors in your LMS dashboard.
        </p>
      </header>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {instructors.map((inst, idx) => (
          <MobileInstructorCard key={idx} instructor={inst} />
        ))}
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto shadow-sm border border-gray-200 rounded-xl">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100">
            <tr>
              <Th>Instructor</Th>
              <Th>Role</Th>
              <Th>Courses</Th>
              <Th>Status</Th>
              <Th>Actions</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {instructors.map((inst, idx) => (
              <InstructorRow key={idx} instructor={inst} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Instructors;

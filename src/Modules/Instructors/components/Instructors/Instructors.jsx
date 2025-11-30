import React from "react";
import Th from "../../../../Ui/components/Th/Th";
import InstructorRow from "../../../../Ui/components/InstructorRow/InstructorRow";
import MobileInstructorCard from "../../../../Ui/components/MobileInstructorCard/MobileInstructorCard";
import useInstructor from "../../../hooks/useInstructor";
import Spinner from "../../../../Ui/components/Spinner/Spinner";
import useModal from "../../../hooks/useModal";
import Modal from "../../../../Ui/components/Modal/Modal";
import ConfirmAction from "../../../SharedModule/components/ConfirmAction/ConfirmAction";

const Instructors = () => {
  // const instructors = [
  //   {
  //     name: "Sara Lee",
  //     email: "sara.lee@example.com",
  //     avatar: "",
  //     role: "Senior Lecturer",
  //     courses: ["JavaScript Basics", "Advanced React", "Node.js"],
  //     status: "Active",
  //   },
  //   {
  //     name: "Ahmed Khaled",
  //     email: "ahmed.khaled@example.com",
  //     avatar: "https://i.pravatar.cc/150?img=33",
  //     role: "Course Instructor",
  //     courses: ["HTML5", "CSS3"],
  //     status: "Inactive",
  //   },
  // ];

  const { isOpen, selected, openModal, closeModal } = useModal();

  const { instructors, loading, error, deleteInstructor } = useInstructor(
    "https://e-commerce-api-kmhw.vercel.app/api/products"
  );
  if (loading) return <Spinner />;
  if (error) return <p className="text-red-800 m-auto">Error: {error}</p>;
  return (
    <>
      <section className="max-w-7xl p-6 space-y-6 bg-gray-50">
        <header>
          <h2 className="text-2xl font-bold text-gray-800">Instructors</h2>
        </header>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-4">
          {instructors.map((instructor, i) => (
            <MobileInstructorCard
              key={i}
              instructor={instructor}
              onDelete={() => openModal(instructor)}
            />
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
              {instructors.map((instructor, i) => (
                <InstructorRow
                  key={i}
                  instructor={instructor}
                  onDelete={() => openModal(instructor)}
                />
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <Modal isOpen={isOpen} onClose={closeModal}>
        {/* Delete confirm  */}
        <ConfirmAction
          title="Are you sure?"
          message={`Delete "${selected?.title}" permanently?`}
          action={"Delete"}
          onCancel={closeModal}
          onConfirm={() => {
            deleteInstructor(selected?._id);
            closeModal();
          }}
        />
      </Modal>
    </>
  );
};

export default Instructors;

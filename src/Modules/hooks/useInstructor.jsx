import { useState, useEffect } from "react";
import axios from "axios";
import toastifiaction from "../../utils/tostifiaction";

const useInstructor = (baseUrl) => {
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const getAllInstructors = async () => {
      setLoading(true);
      try {
        const response = await axios({ method: "get", url: baseUrl });
        setInstructors(response.data.data);
      } catch (err) {
        setError(err.message || "Get Instructors data failed!");
      } finally {
        setLoading(false);
      }
    };
    getAllInstructors();
  }, [baseUrl]);

  // Delete instructor
  const deleteInstructor = async (id) => {
    setLoading(true);
    try {
      await axios({
        method: "delete",
        url: `${baseUrl}/${id}`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      toastifiaction("Instructor was successfully deleted", "success");
      setInstructors((prev) =>
        prev.filter((instructor) => instructor._id !== id)
      );
      
    } catch (err) {
      toastifiaction("Failed to delete instructor", "error");
      setError(err.message || "Delete failed!");
      
    }finally {
        setLoading(false);
      }
  };
  return {
    instructors,
    loading,
    error,
    deleteInstructor,
  };
};

export default useInstructor;

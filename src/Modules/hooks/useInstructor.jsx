import { useState, useEffect } from "react";
import axios from "axios";

const useInstructor = (baseUrl) => {
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  return {
    instructors,
    loading,
    error,
  };
};

export default useInstructor;

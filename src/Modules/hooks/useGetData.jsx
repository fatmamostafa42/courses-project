import axios from "axios";
import React, { useEffect, useState } from "react";

const useGetData = (url) => {
  const [data, setData] = useState([]);

  const getAllData = async () => {
    try {
      // axios(url, method)
      const response = await axios({
        baseURL: url,
        method: "get",
      });
      const data = await response.data.data;
      console.log(data);

      //from useState
      setData(data);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    getAllData();
  }, []);

  return {
    data,
    getAllData,
  };
};

export default useGetData;

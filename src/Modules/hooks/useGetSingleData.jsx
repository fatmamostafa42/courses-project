import React from 'react'

const useGetSingleData = (url,id) => {
    
    const getAllData = async () => {
      try {
        // axios(url, method)
        const response = await axios({
          baseURL: `url ${id}`,
          method: "get",
        });
        const data = await response.data;
        console.log(data);

        //from useState
      } catch (e) {
        console.log(e);
      }
    };
    useEffect(() => {
      getAllData();
    }, []);
  return (
    <div>useGetSingleData</div>
  )
}

export default useGetSingleData
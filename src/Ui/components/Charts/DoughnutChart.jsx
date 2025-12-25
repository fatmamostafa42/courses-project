import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import axios from "axios";
import React, { useEffect, useState } from "react";

ChartJS.register(ArcElement, Tooltip, Legend);



function DoughnutChart() {
  const [course, setCourse] = useState([]);
  const [label, setLabel] = useState([]);
  const [category, setCategory] = useState([]);




  

  const getAllCourses = async () => {
    try {
      const response = await axios.get(
        "https://e-commerce-api-kmhw.vercel.app/api/products"
      );

      console.log(response?.data?.data);
      setCourse(response?.data?.data)
//console.log(course);


      const labelArray = response?.data?.data;
      const newArray = labelArray.map((coursesLabel) => coursesLabel.category);
      console.log(newArray);

      const removeDuplicateLabel = new Set(newArray);
      const uniqueLabel = [...removeDuplicateLabel];
      console.log(uniqueLabel);
      setLabel(uniqueLabel)


      const numberOfFilletedCategories = uniqueLabel.map((uniLabel)=>{
        return newArray.filter((filteredLabel)=>{
                return uniLabel == filteredLabel
        }).length
      })

console.log(numberOfFilletedCategories);
setCategory(numberOfFilletedCategories)

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {getAllCourses()}, []);
 

  const data = {
  labels: label,
  datasets: [
    {
      label: "# of Votes",
      data: category,

      backgroundColor: [
        "rgba(255, 99, 132, 0.2)",
        "rgba(54, 162, 235, 0.2)",
        "rgba(255, 206, 86, 0.2)",
        "rgba(75, 192, 192, 0.2)",
        "rgba(153, 102, 255, 0.2)",
        
      ],
      borderColor: [
        "rgba(255, 99, 132, 1)",
        "rgba(54, 162, 235, 1)",
        "rgba(255, 206, 86, 1)",
        "rgba(75, 192, 192, 1)",
        "rgba(153, 102, 255, 1)",
      
      ],
      borderWidth: 1,
    },
  ],
};

  return(<>
 <Doughnut data={data} />
 {course.map((item)=> <h2>{item.category}</h2>)}
  </>)
  
}

export default DoughnutChart;

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { faker } from '@faker-js/faker';
import React from "react";



ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

function AreaChart() {

    const options = {
  responsive: true,
  plugins: {
    legend: {
      display: false ,
    },
    
  },
};

const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];

 const data = {
  labels,
  datasets: [
    {
      fill: true,
      label: "Chart",
      data: labels.map(() => faker.number.int({ min: 0, max: 1000 })),
      borderColor: 'rgb(169, 169, 169)',
      backgroundColor: 'rgb(178, 190, 181)',
      tension: 0.5, // wave
    },
  ],
};

  return <Line options={options} data={data} />
}

export default AreaChart

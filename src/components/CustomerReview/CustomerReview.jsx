import React from "react";
import { Line } from "react-chartjs-2";
import './CustomerReview.css';
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  CategoryScale,
} from "chart.js";

// Register the necessary Chart.js components
ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  CategoryScale
);

const CustomerReview = () => {
  // Data for the line chart
  const data = {
    labels: ["", "", "", "", "", ""], // Empty labels to match the image (no x-axis labels)
    datasets: [
      {
        label: "Customer Review Data",
        data: [5, 3, 10, 5, 15, 25], // Adjusted data to match the curve in the image
        borderColor: "red",
        pointBackgroundColor: "red",
        pointBorderColor: "red",
        pointRadius: [0, 0, 0, 0, 0, 5], // Only the last point has a radius (red dot)
        pointHoverRadius: 5,
        fill: true,
        tension: 0.4, // Smooth curve
      },
    ],
  };

  // Chart options to customize appearance
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Hide the legend
      },
      tooltip: {
        enabled: false, // Disable tooltips
      },
    },
    scales: {
      x: {
        display: false, // Hide x-axis labels
      },
      y: {
        display: false, // Hide y-axis labels
        beginAtZero: true,
        max: 30, // Adjusted to fit the data range
      },
    },
  };

  // Create a gradient for the fill
  const chartRef = React.useRef(null);
  React.useEffect(() => {
    const chart = chartRef.current;
    if (chart) {
      const ctx = chart.ctx;
      const gradient = ctx.createLinearGradient(0, 0, 0, chart.height);
      gradient.addColorStop(0, "rgba(200, 180, 220, 0.5)"); // Light purple at the top
      gradient.addColorStop(1, "rgba(150, 130, 180, 0.8)"); // Darker purple at the bottom

      chart.data.datasets[0].backgroundColor = gradient;
      chart.update();
    }
  }, []);

  return (
    <div className="CustomerReview" style={{ position: "relative", height: "200px", width: "90%" }}>
      {/* Line Chart */}
      <Line ref={chartRef} data={data} options={options} />

      {/* ZKC Text in Yellow Box */}
     
    </div>
  );
};

export default CustomerReview;
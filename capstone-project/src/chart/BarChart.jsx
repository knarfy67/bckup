// src/components/BarChart.js
import React from "react";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const BarChart = ({
    labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    data = [12, 19, 3, 5, 2, 3],
}) => {
    const chartData = {
        labels,
        datasets: [
            {
                data,
                backgroundColor: "#A9C46C", // Bar color
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {},
        },
        animation: {
            duration: 1500, // Animation duration in ms
            easing: "easeOutBounce", // Animation easing effect
        },
    };

    return <Bar data={chartData} options={options} />;
};

export default BarChart;

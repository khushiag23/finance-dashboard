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

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const IncomeExpenseChart = ({ data }) => {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: "Income",
        data: data.income,
        backgroundColor: "#10b981",
        borderRadius: 6,
        borderSkipped: false,
      },
      {
        label: "Expenses",
        data: data.expenses,
        backgroundColor: "#ef4444",
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: "top",
        align: "end",
        labels: {
          padding: 15,
          font: {
            size: 12,
            family: "Inter, sans-serif",
          },
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
      tooltip: {
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        padding: 12,
        titleFont: {
          size: 14,
          family: "Inter, sans-serif",
        },
        bodyFont: {
          size: 13,
          family: "Inter, sans-serif",
        },
        callbacks: {
          label: function (context) {
            return `${
              context.dataset.label
            }: $${context.parsed.y.toLocaleString()}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: "rgba(0, 0, 0, 0.05)",
          drawBorder: false,
        },
        ticks: {
          font: {
            size: 11,
            family: "Inter, sans-serif",
          },
          callback: function (value) {
            return "$" + value.toLocaleString();
          },
        },
      },
      x: {
        grid: {
          display: false,
          drawBorder: false,
        },
        ticks: {
          font: {
            size: 11,
            family: "Inter, sans-serif",
          },
        },
      },
    },
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Income vs Expenses</h3>
        <p className="text-sm text-secondary">Monthly Comparison</p>
      </div>
      <div className="card-body" style={{ padding: "1rem" }}>
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
};

export default IncomeExpenseChart;

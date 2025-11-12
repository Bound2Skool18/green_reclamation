import { useEffect, useState } from "react";
import Papa from "papaparse";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";


interface PlotData {
  plot_id: string;
  soil_quality: string;
  rainfall: string;
  temperature: string;
  vegetation_index: string;
  water_availability: string;
  replant_area_score: string;
  irrigation_need: string;
  soil_recovery_time: string;
}

export default function App() {
  const [data, setData] = useState<PlotData[]>([]);

  useEffect(() => {
    Papa.parse("/simulation.csv", {
      download: true,
      header: true,
      complete: (results) => setData(results.data as PlotData[]),
    });
  }, []);

  return (
    <main style={{ padding: "2rem" }}>
      <h1>🌱 Green Reclamation Dashboard</h1>
      <p>AI-assisted land recovery simulation (John Deere x The Last of Us)</p>

      <table
        style={{
          borderCollapse: "collapse",
          width: "100%",
          marginTop: "1.5rem",
          border: "1px solid #ccc",
        }}
      >
        <thead>
          <tr>
            {data[0] &&
              Object.keys(data[0]).map((key) => (
                <th
                  key={key}
                  style={{
                    border: "1px solid #ccc",
                    padding: "0.5rem",
                    background: "#f5f5f5",
                    textAlign: "left",
                  }}
                >
                  {key.replaceAll("_", " ")}
                </th>
              ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {Object.values(row).map((val, j) => (
                <td
                  key={j}
                  style={{
                    border: "1px solid #ddd",
                    padding: "0.5rem",
                    background:
                      row.irrigation_need === "High"
                        ? "#ffebee"
                        : row.irrigation_need === "Medium"
                        ? "#fff8e1"
                        : "#e8f5e9",
                  }}
                >
                  {val}
                </td>
              ))}
            </tr>
          ))}
        </tbody>

      </table>
      
            <h2 style={{ marginTop: "3rem" }}>📊 Environmental Overview</h2>

      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="plot_id" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="soil_quality"
              stroke="#388e3c"
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="vegetation_index"
              stroke="#689f38"
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="water_availability"
              stroke="#0288d1"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <h2 style={{ marginTop: "3rem" }}>💧 Irrigation Need Distribution</h2>

      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="irrigation_need" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="soil_recovery_time" fill="#4caf50" />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </main>
  );
}

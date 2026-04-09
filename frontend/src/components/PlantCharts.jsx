import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#22c55e", "#38bdf8", "#facc15", "#f87171"];

export default function PlantCharts({
  total,
  waterToday,
  upcoming,
  plants,
}) {
  // Bar chart data
  const statusData = [
    { name: "Total", value: total },
    { name: "Water Today", value: waterToday },
    { name: "Upcoming", value: upcoming },
  ];

  // Pie chart data (watering frequency)
  const freqMap = {};
  plants.forEach((p) => {
    freqMap[p.wateringFrequency] =
      (freqMap[p.wateringFrequency] || 0) + 1;
  });

  const freqData = Object.keys(freqMap).map((key) => ({
    name: `${key} days`,
    value: freqMap[key],
  }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mb-12">
      {/* BAR CHART */}
      <div className="bg-gray-800 p-4 rounded-xl">
        <h2 className="text-lg font-semibold mb-4">
          🌱 Plant Status
        </h2>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={statusData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* PIE CHART */}
      <div className="bg-gray-800 p-4 rounded-xl">
        <h2 className="text-lg font-semibold mb-4">
          💧 Watering Frequency
        </h2>

        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={freqData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              {freqData.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

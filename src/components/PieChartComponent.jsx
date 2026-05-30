import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const data = [

    { name: "Blue", value: 10 },
    { name: "Red", },
    { name: "Yellow", },
    { name: "Green", },
    { name: "Orange", },
    { name: "Other", },
];
const data1 = [
    { name: "khemra", value: 30 },
    { name: "Red", value: 34 },
    { name: "Yellow", value: 10 },
    { name: "Green", value: 15 },
    { name: "Orange", value: 10 },
    { name: "Other", value: 5 },

]
const data2 = [
    { name: "guyss", value: 30 },
    { name: "Red", value: 34 },
    { name: "Yellow", value: 10 },
    { name: "Green", value: 15 },
    { name: "Orange", value: 10 },
    { name: "Other", value: 5 },
]
const data3 = [
    { name: "heloo", value: 30 },
    { name: "Red", value: 34 },
    { name: "Yellow", value: 10 },
    { name: "Green", value: 15 },
    { name: "Orange", value: 10 },
    { name: "Other", value: 5 },
]
const COLORS = ["#3b82f6", "#ef4444", "#facc15", "#22c55e", "#f97316", "#94a3b8"];
export default function PieChartComponent() {
    return (
        <div className="p-5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                {[data].map((chartData, i) => (
                    <div key={i} className="bg-white rounded-xl shadow p-5 flex justify-center">
                        <PieChart width={300} height={300}>
                            <Pie
                                data={chartData}
                                cx="50%"
                                cy="50%"
                                outerRadius={100}
                                dataKey="value"

                            >
                                {chartData.map((entry, index) => (
                                    <Cell
                                        key={index}
                                        fill={COLORS[index % COLORS.length]}
                                    />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </div>

                ))}

                {[data2].map((chartData, i) => (
                    <div key={i} className="bg-white rounded-xl shadow p-5 flex justify-center">
                        <PieChart width={300} height={300}>
                            <Pie
                                data={chartData}
                                cx="50%"
                                cy="50%"
                                outerRadius={100}
                                dataKey="value"

                            >
                                {chartData.map((entry, index) => (
                                    <Cell
                                        key={index}
                                        fill={COLORS[index % COLORS.length]}
                                    />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </div>

                ))}

                {[data3].map((chartData, i) => (
                    <div key={i} className="bg-white rounded-xl shadow p-5 flex justify-center">
                        <PieChart width={300} height={300}>
                            <Pie
                                data={chartData}
                                cx="50%"
                                cy="50%"
                                outerRadius={100}
                                dataKey="value"

                            >
                                {chartData.map((entry, index) => (
                                    <Cell
                                        key={index}
                                        fill={COLORS[index % COLORS.length]}
                                    />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </div>

                ))}
                {[data3].map((chartData, i) => (
                    <div key={i} className="bg-white rounded-xl shadow p-5 flex justify-center">
                        <PieChart width={300} height={300}>
                            <Pie
                                data={chartData}
                                cx="50%"
                                cy="50%"
                                outerRadius={100}
                                dataKey="value"

                            >
                                {chartData.map((entry, index) => (
                                    <Cell
                                        key={index}
                                        fill={COLORS[index % COLORS.length]}
                                    />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </div>

                ))}
            </div>
        </div>
    );
}
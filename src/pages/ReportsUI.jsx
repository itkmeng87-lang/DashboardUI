import React from "react";

export default function ReportsUI() {
    const reports = [
        {
            date: "12 July, 2019",
            members: [
                { name: "Jhon", time: "07:20:00", activity: 70, color: "bg-teal-400" },
                { name: "Smith", time: "06:10:00", activity: 62, color: "bg-cyan-500" },
                { name: "Mike", time: "03:12:00", activity: 48, color: "bg-yellow-400" },
                { name: "Doe", time: "02:28:00", activity: 38, color: "bg-pink-500" },
            ],
        },
        {
            date: "16 July, 2019",
            members: [
                { name: "Jhon", time: "07:20:00", activity: 37, color: "bg-teal-400" },
            ],
        },
    ];
    return (
        <div className=" flex overflow-y-auto h-[calc(85vh)]  items-center justify-center ">
            <div className="p-7 mt-140 md:mt-60">
                <h1 className="text-3xl font-semibold text-gray-800 ">Reports</h1>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 ">
                    <div>
                        <label className="block text-sm text-gray-600 mb-2">Project</label>
                        <select className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white text-gray-600">
                            <option>App_extra</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm text-gray-600 mb-2">
                            Team Member
                        </label>
                        <select className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white text-gray-600">
                            <option>Jhon Smith</option>
                        </select>
                    </div>
                    <div className="flex items-end">
                        <button className="w-full bg-teal-500 hover:bg-teal-600 text-white py-2 rounded-md transition">
                            Apply Filter
                        </button>
                    </div>
                    <div>
                        <label className="block text-sm text-gray-600 mb-2">
                            Start Date
                        </label>
                        <input
                            type="date"
                            className="w-full border border-gray-300 rounded-md px-3 py-2"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-600 mb-2">
                            End Date
                        </label>
                        <input
                            type="date"
                            className="w-full border border-gray-300 rounded-md px-3 py-2"
                        />
                    </div>
                </div>
                <div className="mb-5">
                    {reports.map((report, idx) => (
                        <div
                            key={idx}
                            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-semibold text-gray-700">
                                    App_extra
                                </h2>

                                <div className="flex items-center gap-4">
                                    <span className="text-gray-500">Team Helsinki</span>

                                    <span className="bg-teal-500 text-white text-sm px-4 py-1 rounded-lg">
                                        {report.date}
                                    </span>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 font-semibold text-gray-700 mb-4">
                                <p>Member Name</p>
                                <p>Time Worked</p>
                                <p>Average Activity</p>
                            </div>
                            <div className="space-y-5 ">
                                {report.members.map((member, i) => (
                                    <div
                                        key={i}
                                        className="grid grid-cols-3 items-center gap-4"
                                    >
                                        <p className="text-gray-600">{member.name}</p>

                                        <p className="text-gray-600">{member.time}</p>

                                        <div>
                                            <p className="text-sm text-gray-500 mb-1">
                                                {member.activity}%
                                            </p>

                                            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full ${member.color} rounded-full`}
                                                    style={{ width: `${member.activity}%` }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-end mt-6">
                                <button className="text-blue-500 hover:underline text-sm font-medium">
                                    Show Graph
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
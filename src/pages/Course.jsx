import React from 'react'
export default function Course() {
    const courses= [
        { id: 1, title: "React Basics", progress: 70 },
        { id: 2, title: "Tailwind CSS", progress: 40 },
        { id: 3, title: "JavaScript Advanced", progress: 90 },
    ]
    return (
        <div className=" flex overflow-y-auto h-[calc(70vh)] bg-gray-100">
            <main className="flex-1 p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold ">My Courses</h2>
                    <div className="bg-white px-4 py-2 rounded shadow">
                        👨‍🎓 Student Panel
                    </div>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                    {courses.map((course) => (
                        <div
                            key={course.id}
                            className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
                        >
                            <h3 className="text-lg font-bold">{course.title}</h3>
                            <div className="mt-4">
                                <div className="w-full bg-gray-200 rounded-full h-3">
                                    <div
                                        className="bg-blue-500 h-3 rounded-full"
                                        style={{ width: `${course.progress}%` }}
                                    ></div>
                                </div>
                                <p className="text-sm mt-2 text-gray-500">
                                    Progress: {course.progress}%
                                </p>
                            </div>

                            <button className="mt-4 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
                                Continue
                            </button>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}



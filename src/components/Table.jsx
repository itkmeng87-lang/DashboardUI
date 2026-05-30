import React from 'react'

export default function Table() {
    return (
        <div className="mt-6 bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
            <h3 className="mb-4 font-semibold dark:text-white">Recent Users</h3>

            <table className="w-full text-left">
                <thead>
                    <tr className="border-b dark:border-gray-700">
                        <th className="p-2">Name</th>
                        <th>Email</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="border-b dark:border-gray-700">
                        <td className="p-2">John</td>
                        <td>john@gmail.com</td>
                        <td className="text-green-500">Active</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

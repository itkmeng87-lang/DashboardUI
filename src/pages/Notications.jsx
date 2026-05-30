import React from "react";
import { IoSettingsOutline } from "react-icons/io5";
import { IoIosNotificationsOutline } from "react-icons/io";
// import "./Notifications.css";

const notifications = [
    {
        id: 1,
        name: "Jackie Monroe",
        message: "requests permission to change",
        highlight: "Design System",
        type: "Project",
        time: "5 min ago",
        active: true,
        avatar: "https://i.pravatar.cc/150?img=1",
    }]
const notification1 = [

    {
        id: 2,
        name: "Chris Graham",
        message: "has added a new employee",
        highlight: "",
        type: "Employee",
        time: "28 min ago",
        active: true,
        avatar: "https://i.pravatar.cc/150?img=12",
    },
]
const notification2 = [
    {
        id: 3,
        name: "Paul Miller",
        message: "has added a new project",
        highlight: "Mobile App",
        type: "Project",
        time: "12 hours ago",
        active: false,
        avatar: "https://i.pravatar.cc/150?img=15",
    },

]
const notification3 = [
    {
        id: 4,
        name: "Oliver Wilson",
        message: "has added a new vendor and changed the client",
        highlight: "",
        type: "Vendor & Client",
        time: "3 days ago",
        active: false,
        avatar: "https://i.pravatar.cc/150?img=18",
    },
]
export default function Notifications() {
    return (
        <div className="page h-[calc(80vh)] overflow-y-auto p-5">
            <div className="topIcon">
                <div className="bell text-2xl"><IoIosNotificationsOutline /></div>
                <div className="badge">2</div>
            </div>
            <div className="card">
                <div className="header flex justify-between bg-white p-5 rounded-t-3xl ">
                    <h1 className="font-bold text-2xl ">Notifications</h1>
                    <span className="settings text-2xl mt-1"><IoSettingsOutline /></span>
                </div>
                {notifications.map((item) => (
                    <div
                        key={item.id}
                        className={`notification  ${item.active ? "active" : ""}`}
                    >
                        <div className="flex gap-5 mt-2 border-t  p-4 ">
                            <img src={item.avatar} alt={item.name} className="h-15  object-cover rounded-full w-15 mt-3 " />

                            <div className="mt-3">
                                <p className="text">
                                    <strong>{item.name}</strong> {item.message}{" "}
                                    {item.highlight && <strong>{item.highlight}</strong>}
                                </p>

                                <div className="meta">
                                    {item.type} • {item.time}
                                </div>
                            </div>

                            <div className="mt-3">⋮</div>
                        </div>
                    </div>
                ))}
                {notification1.map((item) => (
                    <div
                        key={item.id}
                        className={`notification  ${item.active ? "active" : ""}`}
                    >
                        <div className="flex gap-5 mt-2 border-t  p-4 ">
                            <img src={item.avatar} alt={item.name} className="h-15  object-cover rounded-full w-15 mt-3 " />

                            <div className="mt-3">
                                <p className="text">
                                    <strong>{item.name}</strong> {item.message}{" "}
                                    {item.highlight && <strong>{item.highlight}</strong>}
                                </p>

                                <div className="meta">
                                    {item.type} • {item.time}
                                </div>
                            </div>

                            <div className="mt-3">⋮</div>
                        </div>
                    </div>
                ))}
                {notification2.map((item) => (
                    <div
                        key={item.id}
                        className={`notification  ${item.active ? "active" : ""}`}
                    >
                        <div className="flex gap-5 mt-2 border-t  p-4 ">
                            <img src={item.avatar} alt={item.name} className="h-15 object-cover rounded-full w-15 mt-3 " />

                            <div className="mt-3">
                                <p className="text">
                                    <strong>{item.name}</strong> {item.message}{" "}
                                    {item.highlight && <strong>{item.highlight}</strong>}
                                </p>

                                <div className="meta">
                                    {item.type} • {item.time}
                                </div>
                            </div>

                            <div className="mt-3">⋮</div>
                        </div>
                    </div>
                ))}
                {notification3.map((item) => (
                    <div
                        key={item.id}
                        className={`notification  ${item.active ? "active" : ""}`}
                    >
                        <div className="flex gap-5 mt-2 border-t border-b p-4 ">
                            <img src={item.avatar} alt={item.name} className="h-15  object-cover rounded-full w-15 mt-3 " />

                            <div className="mt-3">
                                <p className="text">
                                    <strong>{item.name}</strong> {item.message}{" "}
                                    {item.highlight && <strong>{item.highlight}</strong>}
                                </p>

                                <div className="meta">
                                    {item.type} • {item.time}
                                </div>
                            </div>

                            <div className="mt-3">⋮</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
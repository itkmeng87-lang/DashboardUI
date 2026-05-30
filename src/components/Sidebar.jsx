import { NavLink } from "react-router-dom";
import { CiLogout } from "react-icons/ci";
import {
  FaTachometerAlt,
  FaCalendarAlt,
  FaChartBar,
  FaBell,
  FaChartLine,
  FaFileAlt,
  FaStickyNote,
  FaUsers,
  FaBook,
  FaUserGraduate,
  FaUserShield,
  FaExclamationCircle,
  FaCog,
  FaLink,
} from "react-icons/fa";

export default function Sidebar({ open, setOpen }) {
  const listbar = [
    { title: "Dashboard", path: "/", icon: FaTachometerAlt },
    { title: "Calendar", path: "/calendar", icon: FaCalendarAlt },
    { title: "Chart", path: "/chart", icon: FaChartBar },
    { title: "Notifications", path: "/notifications", icon: FaBell },
    { title: "Performance", path: "/performance", icon: FaChartLine },
    { title: "Reports", path: "/reports", icon: FaFileAlt },
    { title: "Note", path: "/note", icon: FaStickyNote },
    { title: "LeaderBoard", path: "/leaderboard", icon: FaUsers },
    { title: "Trainings", path: "/trainings", icon: FaUserGraduate },
    { title: "Course", path: "/course", icon: FaBook },
    { title: "Test", path: "/test", icon: FaUserShield },
    { title: "User", path: "/user", icon: FaUsers },
    { title: "Academic", path: "/academic", icon: FaBook },
    { title: "HR", path: "/hr", icon: FaUserShield },
    { title: "Incidents", path: "/incidents", icon: FaExclamationCircle },
    { title: "Settings", path: "/settings", icon: FaCog },
    { title: "Referral", path: "/referral", icon: FaLink },
  ];

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/40 md:hidden z-40"
          onClick={() => setOpen(false)}
        />
      )}
      <div
        className={`fixed md:static top-0 left-0 h-screen w-64 bg-gray-200 dark:bg-gray-900 text-black dark:text-white
        overflow-y-auto p-4
        transform transition-transform duration-300 z-50
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 sidebar-scroll`}
      >
        <h1 className="text-xl font-bold mb-6">Admin</h1>

        <div className="space-y-2 border-b pb-2">
          {listbar.map((item, index) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={index}
                to={item.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-2 rounded-lg transition ${
                    isActive
                      ? "bg-blue-500 text-white"
                      : "hover:bg-gray-300 dark:hover:bg-gray-700"
                  }`
                }
              >
                <Icon size={18} />
                <span>{item.title}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Logout */}
        <div className="mt-4 p-2 text-sm text-red-500 flex items-center cursor-pointer hover:opacity-80">
          <CiLogout className="mr-2" />
          Logout
        </div>
      </div>
    </>
  );
}

import { MdDarkMode } from "react-icons/md";
import { MdOutlineLightMode } from "react-icons/md";

export default function Navbar({ setOpen, dark, setDark }) {
  return (
    <div className="flex  m-2 rounded-lg z-50 dark:shadow justify-between items-center p-4 bg-white dark:bg-gray-600 shadow">
      <button
        onClick={() => setOpen(true)}
        className="md:hidden text-xl"
       >
        ☰
      </button>

      <h2 className="font-extrabold text-3xl  dark:text-white text-blue-600">DashBoard</h2>
      <button
        onClick={() => setDark(!dark)}
        className="bg-gray-200 dark:text-amber-200 text-black text-2xl dark:bg-gray-700 px-3 py-2 rounded"
      >
        {dark ? <MdOutlineLightMode/>: <MdDarkMode/> }
      </button>
    </div>
  );
}
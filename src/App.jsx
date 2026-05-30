import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Table from "./components/Table";
import { Route } from "react-router-dom";
import Routee from "./router/Routee";
export default function App() {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="flex bg-gray-100  dark:bg-gray-900 h-full overflow-hidden">
        <Sidebar open={open} setOpen={setOpen} />
        <div className="flex-1 overflow-hidden">
          <Navbar
            setOpen={setOpen}
            dark={dark}
            setDark={setDark}
          />
          <Routee/>
        </div>
      </div>
    </div>
  );
}
import CartHome from "./CartHome";
import { SiGoogleanalytics } from "react-icons/si";
import PieChartComponent from "../components/PieChartComponent";
const data = [
  { name: "Jan", sales: 400 },
  { name: "Feb", sales: 300 },
  { name: "Mar", sales: 500 },
];

export default function Dashboard() {
  return (
    <div className="h-[calc(85vh)] overflow-y-auto">
      <CartHome />
      <div className="">
        <div className="dark:text-white text-white bg-gray-600 relative fx w-25  p-1 py-1  text-center  rounded-2xl">
          <div className="mt-1.5 text-sm mr-1">
            <SiGoogleanalytics /> 
          </div>
          Analysis
        </div>
        <hr className="text-gray-400 " />
      </div>
      <div className="">
        <PieChartComponent />
        {/* <DataChart/> */}
      </div>
    </div>

  );
}
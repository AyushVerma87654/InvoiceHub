import type { FC } from "react";
import { TiHome } from "react-icons/ti";
import { MdKeyboardArrowRight } from "react-icons/md";
import { FaPlus } from "react-icons/fa";
import MyDatePicker from "./MyDatePicker";
import { BsFileEarmarkExcel } from "react-icons/bs";

interface HomePageProps {}

const HomePage: FC<HomePageProps> = () => {
  return (
    <div className="bg-gray-200 text-xs font-semibold p-2 pb-24">
      <div className="flex justify-between h-12 relative">
        <div className="absolute bottom-0 left-0 flex items-center justify-center tracking-tight text-white bg-(--primary) w-32 h-6 rounded-t-xs">
          <FaPlus size={13} />
          <span className="tracking-tight">NEW QUOTATION</span>
        </div>
        <div className="flex items-center gap-px text-(--primary) ml-auto mr-1">
          <TiHome size={13} className="-mt-px" />
          <MdKeyboardArrowRight size={13} />
          <span>SALES</span>
          <MdKeyboardArrowRight size={13} />
          <span className="text-black">QUOTATION</span>
        </div>
      </div>
      <div className="flex gap-4 bg-white rounded-xs p-2">
        <div className="flex flex-col gap-1 w-[25%]">
          <span className="text-sm">Date</span>
          <MyDatePicker />
        </div>
        <div className="flex flex-col gap-1.5 w-[25%]">
          <span className="text-sm">Change</span>
          <select className="border border-gray-200 rounded-xs px-2 py-0.5 flex items-center gap-2 cursor-pointer w-full h-7 text-gray-600 text-[10px] -mb-1">
            <option value="" disabled selected>
              Change...
            </option>
            <option value="option1">Option 1</option>
            <option value="option2">Option 2</option>
            <option value="option3">Option 3</option>
          </select>
        </div>
        <div className="flex flex-col gap-0.5 w-[25%]">
          <span className="text-sm">Zone/Region</span>
          <select className="border border-gray-200 rounded-xs px-2 py-0.5 flex items-center gap-2 cursor-pointer w-full h-7 text-gray-600 text-[10px]">
            <option value="" disabled selected>
              Select Zone/Region
            </option>
            <option value="north">North</option>
            <option value="south">South</option>
            <option value="east">East</option>
            <option value="west">West</option>
          </select>
        </div>
        <div className="flex items-center justify-center gap-1 text-white w-fit h-7 rounded-xs bg-green-700 mt-4 px-2 py-1">
          <BsFileEarmarkExcel className="text-gray-400" />
          <span>Excel Download</span>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

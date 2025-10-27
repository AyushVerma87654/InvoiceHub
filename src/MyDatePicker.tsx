import { useState, forwardRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaCalendar } from "react-icons/fa";
import { format } from "date-fns";

const MyDatePicker = () => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const formatWithOrdinal = (date: Date) => {
    const day = date.getDate();
    let suffix = "th";
    if (day === 1 || day === 21 || day === 31) suffix = "st";
    else if (day === 2 || day === 22) suffix = "nd";
    else if (day === 3 || day === 23) suffix = "rd";
    return `${day}${suffix} ${format(date, "MMM yyyy")}`;
  };

  const CustomInput = forwardRef(({ value, onClick }: any, ref: any) => (
    <div
      onClick={onClick}
      ref={ref}
      className="border border-gray-200 rounded-xs px-2 py-1 flex items-center gap-2 cursor-pointer w-full h-7"
    >
      <FaCalendar className="text-gray-900/80" />
      <span
        className={`${
          value ? "text-gray-600" : "text-gray-400"
        } text-gray-400 font-normal tracking-tighter text-[10px] -mt-0.5 ml-2`}
      >
        {selectedDate
          ? formatWithOrdinal(selectedDate)
          : "1st Apr 2025 to 31st Mar 2026"}
      </span>
    </div>
  ));

  return (
    <DatePicker
      selected={selectedDate}
      onChange={(date: Date | null) => setSelectedDate(date)}
      minDate={new Date(2025, 3, 1)}
      maxDate={new Date(2026, 2, 31)}
      customInput={<CustomInput />}
    />
  );
};

export default MyDatePicker;

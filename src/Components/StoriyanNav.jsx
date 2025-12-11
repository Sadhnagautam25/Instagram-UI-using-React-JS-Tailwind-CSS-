import React from "react";
import { ChevronRight } from "lucide-react";

const StoriyanNav = () => {
  return (
    <div className="w-full flex justify-between px-3">
      <span className="text-gray-600 font-bold text-[12px]">Stories</span>
      <span className="text-gray-600 font-bold text-[12px] flex justify-center items-center">
        {" "}
        <ChevronRight size={16} strokeWidth={3} /> Watch all
      </span>
    </div>
  );
};

export default StoriyanNav;

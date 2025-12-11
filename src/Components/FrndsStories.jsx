import React from "react";

const FrndsStories = ({data}) => {
  return (
    <div className="flex flex-col justify-center items-center cursor-pointer">
      <div
        className="p-[3px] bg-linear-to-tr 
          from-[#F58529] 
          via-[#DD2A7B] 
          via-[#8134AF] 
          to-[#515BD4]
           animate-spin-slow rounded-full flex justify-center items-center"
      >
        {" "}
        <div className="size-[50px] rounded-full overflow-hidden">
          {" "}
          <img
            className="w-full h-full object-cover object-center"
            src={data.profile}
            alt=""
            srcset=""
          />
        </div>
      </div>
      <h1 className="text-[12px] font-semibold text-gray-600">{data.name}</h1>
    </div>
  );
};

export default FrndsStories;

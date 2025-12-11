import React from "react";
import { Ellipsis } from "lucide-react";

const PostNavbar = ({ data }) => {
  const gradientBorder = data.isFrnd
    ? "p-[3px] bg-linear-to-tr from-[#F58529] via-[#DD2A7B] via-[#8134AF] to-[#515BD4]"
    : "p-[3px]";

  return (
    <div className="w-full flex justify-between items-center px-3">
      <div className="flex items-center pt-2 gap-1">
        <div
          className={`${gradientBorder} size-[37px] animate-spin-slow rounded-full flex justify-center items-center`}
        >
          <div className="size-8 rounded-full overflow-hidden flex justify-center items-center">
            <img
              className="w-full h-full object-cover object-center"
              src={data.profilePic}
              alt={data.username}
            />
          </div>
        </div>

        <h1 className="text-[12px] font-semibold text-gray-700">
          {data.username}
        </h1>
      </div>

      <Ellipsis size={15} />
    </div>
  );
};

export default PostNavbar;


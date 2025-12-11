import React, { useState } from "react";
import { Heart } from "lucide-react";

const PostMian = ({ data, onLike }) => {
  const [mouseEnteronImg, setMouseEnteronImg] = useState(50);
  const [isLikedPost, setisLikedPost] = useState(false);

  const handleDoubleClick = () => {
    onLike(); // ← this updates only THAT post
    setisLikedPost(true);

    setTimeout(() => setisLikedPost(false), 1200);
  };

  return (
    <div className="w-[95%] m-auto rounded-2xl h-60 overflow-hidden mt-2 relative">
      <img
        onMouseEnter={() => setMouseEnteronImg(0)}
        onMouseLeave={() => setMouseEnteronImg(50)}
        onDoubleClick={handleDoubleClick} // <<-- make sure we call the handler
        className="w-full h-full object-cover cursor-pointer"
        src={data.imageUrl}
        alt="User Post Image"
      />

      <div
        className="
          w-full z-10 h-[50px] rounded-t-2xl flex justify-center items-center
          absolute left-0
          transition-all duration-500 ease-in-out
          bg-black/30 backdrop-blur-md
          border-t border-white/30 shadow-lg
        "
        style={{ top: `-${mouseEnteronImg}px` }}
      >
        <h1 className="text-white font-semibold text-[13px] tracking-wide">
          {data.title}
        </h1>
      </div>

      {/* Centered heart — pointer-events-none so it won't block clicks */}
      <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none">
        <Heart
          size={80} // use lucide 'size' prop for icon size
          className={`transition-transform duration-300 ${
            isLikedPost
              ? "scale-70 opacity-100 fill-red-600 stroke-red-600"
              : "scale-0 opacity-0"
          }`}
        />
      </div>
    </div>
  );
};

export default PostMian;

import { Heart } from "lucide-react";
import { MessageCircle } from "lucide-react";
import { Send } from "lucide-react";
import { Bookmark } from "lucide-react";

const PostFooter = ({ data, isLiked, onToggleLike }) => {
  return (
    <div className="w-full  px-3 pt-3">
      <div className="flex justify-between items-center cursor-pointer">
        <div className="flex justify-center items-center gap-2.5">
          {" "}
          <Heart
            size={19}
            onClick={onToggleLike}
            className={` ${
              isLiked ? "fill-red-500 stroke-red-500" : "stroke-gray-600 "
            }`}
          />
          <MessageCircle size={18} color=" #4a5565 " />
          <Send size={17} color=" #4a5565 " />
        </div>
        <Bookmark size={18} color=" #4a5565 " />
      </div>
      <h1 className="text-[11px] text-gray-800 font-semibold mt-1">
        <span>{isLiked ? data.likes + 1 : data.likes} </span>Likes
      </h1>
    </div>
  );
};

export default PostFooter;

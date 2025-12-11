import React from "react";
import { Camera } from "lucide-react";
import { Send } from "lucide-react";

const InstaNavbarjsx = () => {
  return (
    <div className="w-full flex justify-between items-center px-3 absolute top-8 left-0 right-0">
      <Camera size={20} color="#6c757d" />
      <h1 id="logo" className="text-3xl tracking-wider font-semibold">
        Instagram
      </h1>
      <Send size={20} color="#6c757d" />
    </div>
  );
};

export default InstaNavbarjsx;

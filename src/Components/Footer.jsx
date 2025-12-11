import React from "react";
import { House } from "lucide-react";
import { Search } from "lucide-react";
import { CirclePlus } from "lucide-react";

import { Heart } from "lucide-react";

import { User } from "lucide-react";

const Footer = () => {
  return (
    <div className="w-full absolute bottom-0 left-0 flex justify-between items-center px-3 py-3 bg-white">
      <House size={18} color="#4a5565" strokeWidth={3}/>
      <Search size={18} color="gray" strokeWidth={3}/>
      <CirclePlus size={35} color="gray" />
      <Heart size={18} color="gray" strokeWidth={3}/>
      <User size={18} color="gray" strokeWidth={3}/>
    </div>
  );
};

export default Footer;

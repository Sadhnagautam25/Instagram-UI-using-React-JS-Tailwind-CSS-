import React from "react";
import InstaNavbar from "./InstaNavbar.jsx";
import Storiyan from "./Storiyan.jsx";
import Footer from "./Footer.jsx";
import InstaPost from "./InstaPost.jsx";

const InstaPage = () => {
  return <div className="w-[90%] h-[95%] bg-gray-100 rounded-3xl overflow-hidden relative">
    <InstaNavbar/>
    <Storiyan/>
    <InstaPost/>
    <Footer/>
  </div>;
};

export default InstaPage;

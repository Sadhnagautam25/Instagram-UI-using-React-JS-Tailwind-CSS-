import React from "react";
import InstaPage from "./Components/InstaPage";


const App = () => {
  return (
    <div className="w-full h-screen bg-blue-200 flex justify-center items-center">
      <div
        id="Insta"
        className="w-[22%] h-[90%] rounded-4xl flex justify-center items-center shadow-2xl shadow-gray-400 bg-gray-200"
      >
        <InstaPage />
      </div>
    </div>
  );
};

export default App;

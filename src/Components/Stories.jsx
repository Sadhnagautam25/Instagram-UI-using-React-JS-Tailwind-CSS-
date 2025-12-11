import React from "react";
import FrndsStories from "./FrndsStories";
import { Plus } from "lucide-react";

const Stories = () => {
  const storyData = [
    {
      id: 1,
      name: "Priya",
      profile:
        "https://images.unsplash.com/photo-1569292912461-802a58b76d5f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D",
    },
    {
      id: 2,
      name: "Aarav",
      profile:
        "https://images.unsplash.com/photo-1645090530943-eb6b579c04d8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDd8fHxlbnwwfHx8fHw%3D",
    },
    {
      id: 3,
      name: "Zoya",
      profile:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=60&auto=format",
    },
    {
      id: 4,
      name: "Manish",
      profile:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 5,
      name: "Riya",
      profile:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=60&auto=format",
    },
    {
      id: 6,
      name: "Kabir",
      profile:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=60&auto=format",
    },
    {
      id: 7,
      name: "Advika",
      profile:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=60&auto=format",
    },
    {
      id: 8,
      name: "Rohit",
      profile:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=600&q=60&auto=format",
    },
    {
      id: 9,
      name: "Sara",
      profile:
        "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&q=60&auto=format",
    },
    {
      id: 10,
      name: "Arjun",
      profile:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=60&auto=format",
    },
  ];

  return (
    <div className="w-full h-[79%] flex gap-4 pl-3">
      <div
        id="MyStories"
        className=" h-full flex flex-col justify-center items-center relative cursor-pointer  "
      >
        <div className="size-14 rounded-full overflow-hidden">
          {" "}
          <img
            className="w-full h-full object-cover object-center"
            src="https://images.unsplash.com/photo-1576769488241-605bfd2ffdaf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D"
         
          />
        </div>
        <div className="absolute -right-[3px] bottom-7 size-4 bg-blue-500 rounded-full flex justify-center items-center">
          <Plus size={18} color="white" strokeWidth={2} />
        </div>
        <h1 className="text-[12px] font-semibold text-gray-600 whitespace-nowrap">
          Your Story
        </h1>
      </div>

      <div id="FrndsStories" className="grow h-full flex gap-2 overflow-scroll">
        {storyData.map((data) => {
          return <FrndsStories data={data} />;
        })}
      </div>
    </div>
  );
};

export default Stories;

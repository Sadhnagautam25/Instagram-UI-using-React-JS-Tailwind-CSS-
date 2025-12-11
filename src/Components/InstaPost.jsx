import PostNavbar from "./PostNavbar";
import PostMian from "./PostMian";
import PostFooter from "./PostFooter";
import { useState } from "react";

const InstaPost = () => {
  const Posts = [
    {
      id: 0,
      username: "Westley.windler",
      profilePic:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=764&auto=format&fit=crop",
      title: "Enjoying the vibes ✨",
      imageUrl:
        "https://fiverr-res.cloudinary.com/images/q_auto,f_auto/gigs/350906388/original/c2866d6d723ff9b5a8d6f55a05a423e64d04f397/design-visit-visa-dubai-post.jpg",
      likes: 345,
      isFrnd: false,
    },
    {
      id: 1,
      username: "sadhnagautam",
      profilePic: "https://randomuser.me/api/portraits/women/12.jpg",
      title: "Enjoying the vibes ✨",
      imageUrl: "https://picsum.photos/600/600?random=1",
      likes: 345,
      isFrnd: true,
    },
    {
      id: 2,
      username: "john_doe",
      profilePic: "https://randomuser.me/api/portraits/men/33.jpg",
      title: "Nature never disappoints 🍃",
      imageUrl: "https://picsum.photos/600/600?random=2",
      likes: 912,
      isFrnd: true,
    },
    {
      id: 3,
      username: "emma_wat",
      profilePic: "https://randomuser.me/api/portraits/women/44.jpg",
      title: "Sunset moments 🌅",
      imageUrl: "https://picsum.photos/600/600?random=3",
      likes: 501,
      isFrnd: false,
    },
    {
      id: 4,
      username: "travelbuddy",
      profilePic: "https://randomuser.me/api/portraits/men/17.jpg",
      title: "Wander often, wonder always ✈️",
      imageUrl: "https://picsum.photos/600/600?random=4",
      likes: 780,
      isFrnd: true,
    },
    {
      id: 5,
      username: "foodiequeen",
      profilePic: "https://randomuser.me/api/portraits/women/9.jpg",
      title: "Yummy lunch vibes 😍",
      imageUrl: "https://picsum.photos/600/600?random=5",
      likes: 620,
      isFrnd: false,
    },
    {
      id: 6,
      username: "nature_girl",
      profilePic: "https://randomuser.me/api/portraits/women/72.jpg",
      title: "Lost in nature 🍀",
      imageUrl: "https://picsum.photos/600/600?random=6",
      likes: 834,
      isFrnd: true,
    },
    {
      id: 7,
      username: "coderlife",
      profilePic: "https://randomuser.me/api/portraits/men/41.jpg",
      title: "Debugging all day 😭",
      imageUrl: "https://picsum.photos/600/600?random=7",
      likes: 289,
      isFrnd: false,
    },
    {
      id: 8,
      username: "artist_vibes",
      profilePic: "https://randomuser.me/api/portraits/women/23.jpg",
      title: "Colors of life 🎨",
      imageUrl: "https://picsum.photos/600/600?random=8",
      likes: 713,
      isFrnd: false,
    },
    {
      id: 9,
      username: "fitness_pro",
      profilePic: "https://randomuser.me/api/portraits/men/5.jpg",
      title: "No pain, no gain 💪",
      imageUrl: "https://picsum.photos/600/600?random=9",
      likes: 950,
      isFrnd: true,
    },
    {
      id: 10,
      username: "city_lights",
      profilePic: "https://randomuser.me/api/portraits/men/38.jpg",
      title: "Night vibes are the best 🌃",
      imageUrl: "https://picsum.photos/600/600?random=10",
      likes: 432,
      isFrnd: false,
    },
    {
      id: 11,
      username: "travelwithme",
      profilePic: "https://randomuser.me/api/portraits/women/14.jpg",
      title: "Beach therapy 🏖️",
      imageUrl: "https://picsum.photos/600/600?random=11",
      likes: 768,
      isFrnd: false,
    },
    {
      id: 12,
      username: "petslover",
      profilePic: "https://randomuser.me/api/portraits/women/3.jpg",
      title: "My cute buddy 🐶",
      imageUrl: "https://picsum.photos/600/600?random=12",
      likes: 855,
      isFrnd: false,
    },
    {
      id: 13,
      username: "motivation_daily",
      profilePic: "https://randomuser.me/api/portraits/men/8.jpg",
      title: "Rise and grind ☀️",
      imageUrl: "https://picsum.photos/600/600?random=13",
      likes: 543,
      isFrnd: true,
    },
    {
      id: 14,
      username: "car_enthusiast",
      profilePic: "https://randomuser.me/api/portraits/men/27.jpg",
      title: "Dream ride 😍",
      imageUrl: "https://picsum.photos/600/600?random=14",
      likes: 988,
      isFrnd: false,
    },
    {
      id: 15,
      username: "thebookworm",
      profilePic: "https://randomuser.me/api/portraits/women/26.jpg",
      title: "Lost in stories 📚",
      imageUrl: "https://picsum.photos/600/600?random=15",
      likes: 470,
      isFrnd: false,
    },
    {
      id: 16,
      username: "coffee_addict",
      profilePic: "https://randomuser.me/api/portraits/men/11.jpg",
      title: "Morning fuel ☕",
      imageUrl: "https://picsum.photos/600/600?random=16",
      likes: 650,
      isFrnd: true,
    },
    {
      id: 17,
      username: "fashion_diva",
      profilePic: "https://randomuser.me/api/portraits/women/1.jpg",
      title: "OOTD ✨",
      imageUrl: "https://picsum.photos/600/600?random=17",
      likes: 721,
      isFrnd: false,
    },
    {
      id: 18,
      username: "wander_soul",
      profilePic: "https://randomuser.me/api/portraits/men/49.jpg",
      title: "Exploring the unknown 🌍",
      imageUrl: "https://picsum.photos/600/600?random=18",
      likes: 800,
      isFrnd: false,
    },
    {
      id: 19,
      username: "selfcaretime",
      profilePic: "https://randomuser.me/api/portraits/women/58.jpg",
      title: "Self love is the best love 💖",
      imageUrl: "https://picsum.photos/600/600?random=19",
      likes: 677,
      isFrnd: false,
    },
    {
      id: 20,
      username: "gamer_zone",
      profilePic: "https://randomuser.me/api/portraits/men/15.jpg",
      title: "GG! 🎮",
      imageUrl: "https://picsum.photos/600/600?random=20",
      likes: 934,
      isFrnd: false,
    },
  ];

  const [isLiked, setIsLiked] = useState(Posts.map(() => false));
  const toggleLike = (index, value) => {
    setIsLiked((prev) => {
      const copy = [...prev];
      copy[index] = value !== undefined ? value : !copy[index];
      return copy;
    });
  };

  return (
    <div
      id="Post-Container"
      className=" w-full h-screen overflow-y-auto bg-gray-100 pb-89"
    >
      <div className="flex flex-col space-y-1">
        {Posts.map((post, index) => {
          return (
            <div className="w-full min-h-[350px]">
              <PostNavbar data={post} />
              <PostMian
                data={post}
                onLike={() => toggleLike(index, true)}
                
              />
              <PostFooter
                data={post}
                isLiked={isLiked[index]}
                onToggleLike={() => toggleLike(index)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InstaPost;

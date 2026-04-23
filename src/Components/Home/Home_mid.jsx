import React from "react";
import { useRef } from "react";
import { FaGlobeAsia } from "react-icons/fa";
import { AiFillPicture } from "react-icons/ai";
import { MdOutlineGifBox } from "react-icons/md";
import { MdEmojiEmotions } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { IoTimeSharp } from "react-icons/io5";
import { FaFlag } from "react-icons/fa";
import { CgMoreO } from "react-icons/cg";
import { IoMdChatbubbles } from "react-icons/io";
import { IoChatbubbleOutline } from "react-icons/io5";
import { MdReviews } from "react-icons/md";
import { AiFillHeart } from "react-icons/ai";
import { FaShareAlt } from "react-icons/fa";

const Home_mid = () => {
  const videoRef = useRef([]);
  //   means videoRef = {
  //   current: []
  // }

  const handelplay = (currentIndex) => {
    videoRef.current.forEach((video, index) => {
      // video => the actual DOM element
      if (video && index !== currentIndex) {
        video.pause();
      }
    });
  };

  const posts = [
    {
      id: 0,
      type: "image",

      user_img:
        "https://pbs.twimg.com/profile_images/2042180933348982785/cJiNwIa1_normal.jpg",
      user_name: "Mr. Pramanik",
      user_id: "Arijit@450",
      post_time: "21 hr",
      topic: "About Web Field",
      des1: "Thank you @GalParallaxe for your generosity.🙏",
      des2: "Thank you @GalParallaxe for your generosity.🙏",
      des3: "Thank you @GalParallaxe for your generosity.🙏",
      post: "https://pbs.twimg.com/media/HFuu4plWAAEClJh?format=jpg&name=large",
      post_comment: "11.5k",
      post_views: "1M",
      post_like: "79k",
      post_sharing: "40.6k",
    },
    {
      id: 1,
      type: "video",

      user_img:
        "https://pbs.twimg.com/profile_images/2042180933348982785/cJiNwIa1_normal.jpg",

      user_name: "Mr. Pramanik",
      user_id: "Arijit@450",
      post_time: "2 days ago ",
      topic: "Naruto Shippuden",
      des1: "4th great ninja war",
      des2: "Sasuke entries!!!!!",
      des3: "Nine tails vs ten tails",
      post: "/video/a0.mp4",
      post_comment: "89.5k",
      post_views: "9M",
      post_like: "702k",
      post_sharing: "100.6k",
    },
    {
      id: 2,
      type: "image",

      user_img:
        "https://th.bing.com/th?q=Google+Logo+White+Background&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.4&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247",

      user_name: "www.google.com",
      user_id: "google@10",
      post_time: "1 day ago",
      topic: "About Data Scientist Field",
      des1: "Be a Data scientist ",
      des2: "The way off new world",
      des3: "Boost your coding journey today!",
      post: "https://th.bing.com/th/id/OIP.w50thsSvTmYKpeHT5vrHWQHaEK?w=304&h=180&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3",
      post_comment: "81.5k",
      post_views: "6lakhs",
      post_like: "90k",
      post_sharing: "90.6k",
    },
    {
      id: 3,
      type: "image",

      user_img:
        "https://th.bing.com/th?q=Google+Logo+White+Background&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.4&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247",

      user_name: "www.google.com",
      user_id: "google@10",
      post_time: "3 days ago",
      topic: "AI OR ML ?",
      des1: "Free internship!!!",
      des2: "",
      des3: "make your grab on ML or AI",
      post: "https://th.bing.com/th/id/OIP.AL_9P4J5akpKuZQl6BU7kgHaDl?w=338&h=169&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3",
      post_comment: "6.5k",
      post_views: "9M",
      post_like: "9k",
      post_sharing: "90.6k",
    },
    {
      id: 4,
      type: "image",

      user_img:
        "https://th.bing.com/th?q=Microsoft+Windows+7+Logo&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.4&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247",

      user_name: "Mr. Pramanik",
      user_id: "Arijit@450",
      post_time: "21 hr",
      topic: "build your career on microsoft devbox",
      des1: "Free internship!!!",
      des2: "",
      des3: "",
      post: "https://th.bing.com/th/id/OIP.xUpQhE9UTL6TsXlshdpgTAHaEy?w=236&h=180&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3",
      post_comment: "6.5k",
      post_views: "9M",
      post_like: "9k",
      post_sharing: "90.6k",
    },
    {
      id: 5,
      type: "video",

      user_img:
        "https://th.bing.com/th?q=Tokyo+TV+Logo+2D+Model&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.4&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247",

      user_name: "Tv Tokyo",
      user_id: "@tvtokyo",
      post_time: "14 hr",
      topic: "looking for best songs?",
      des1: "check it out",
      des2: "",
      des3: "",
      post: "/video/a1.mp4",
      post_comment: "6.5k",
      post_views: "9M",
      post_like: "9k",
      post_sharing: "90.6k",
    },
    {
      id: 6,
      type: "video",

      user_img:
        "https://th.bing.com/th/id/OIP.LZJX66B4YwTqa01PIpZ02AHaC6?w=283&h=137&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3",

      user_name: "studio mappa",
      user_id: "Mappa",
      post_time: "2 hr",
      topic: "Men in every universe ",
      des1: "",
      des2: "",
      des3: "",
      post: "/video/a2.mp4",
      post_comment: "6.5k",
      post_views: "9M",
      post_like: "9k",
      post_sharing: "90.6k",
    },
    {
      id: 7,
      type: "video",

      user_img:
        "https://pbs.twimg.com/profile_images/2042180933348982785/cJiNwIa1_normal.jpg",

      user_name: "Mr. Pramanik",
      user_id: "Arijit@450",
      post_time: "21 hr",
      topic: "Your name",
      des1: "Full story is based on the two strangers who knows each other very well but even still not remember their names",
      des2: "",
      des3: "make your grab on ML or AI",
      post: "/video/a3.mp4",
      post_comment: "6.5k",
      post_views: "9M",
      post_like: "9k",
      post_sharing: "90.6k",
    },
  ];

  return (
    <div className="flex flex-col gap-0">
      <nav className="flex  h-16 border border-t-black border-b-[#2F3336] border-x-black justify-around items-center sm:sticky sm:top-0 sm:bg-black/40  sm:opacity-96 sm:backdrop-blur-3xl z-40 ">
        <div className="for w-1/2 h-full font-medium hover:bg-[#131417] hover:cursor-pointer flex flex-col  justify-center items-center  transition-all duration-400">
          <span>for</span>
          <div className="under_line w-8 h-1 bg-[#1d9bf0] rounded-full relative top-4 "></div>
        </div>
        <div className="for w-1/2 h-full font-medium hover:bg-[#131417] hover:cursor-pointer flex flex-col  justify-center items-center  transition-all duration-400">
          <span>Follow</span>
          <div className="under_line w-12 h-1 bg-[#1d9bf0] rounded-full relative top-4 "></div>
        </div>
      </nav>

      <div className="user_post border h-[205px] border-y-[#2F3336] border-x-black relative ">
        <div className="input w-full flex justify-start px-9 py-5 gap-5">
          <div className="img w-9 ">
            <img
              alt=""
              draggable="true"
              src="https://pbs.twimg.com/profile_images/2042180933348982785/cJiNwIa1_normal.jpg"
              className="w-full object-contain rounded-full"
            />
          </div>
          <input
            type="text"
            placeholder="What's Happening ?"
            className=" w-[87%] border border-none outline-none bg-black text-xl placeholder-gray-500"
          />
        </div>

        <div className="reply w-[82%] border border-black border-b-[#2F3336]  absolute right-11 top-20 flex gap-3  items-center py-2  ">
          <span className="text-[#1d9bf0]">
            <FaGlobeAsia />
          </span>
          <span className="text-[#1d9bf0] font-medium">
            Everyone can reply...
          </span>
        </div>

        <div className="icov_btn w-[70%] flex absolute bottom-5 right-10 items-center justify-between sm:gap-2">
          <div className="icons flex gap-2 sm:gap-5 ">
            <span className="text-[#1d9bf0] text-xl">
              <AiFillPicture />
            </span>
            <span className="text-[#1d9bf0]   text-xl">
              <MdOutlineGifBox />
            </span>
            <span className="text-[#1d9bf0] text-xl">
              <MdEmojiEmotions />
            </span>
            <span className="text-[#1d9bf0] text-xl">
              <FaLocationDot />
            </span>
            <span className="text-[#1d9bf0] text-xl">
              <IoTimeSharp />
            </span>
            <span className="text-[#1d9bf0] text-xl">
              <FaFlag />
            </span>
          </div>
          <button className="bg-white w-[50px] sm:w-[70px] h-9 rounded-2xl text-black text-sm hover:bg-slate-200 font-medium">
            Post
          </button>
        </div>
      </div>

      <div className="show_post_bar text-[#1d9bf0] border  border-y-[#2F3336] border-x-black font-medium text-center py-5 ">
        Show all posts
      </div>

      {posts.map((i, index) => (
        // i => single  obj
        <div
          key={i.id}
          className="posts w-full border  border-y-[#2F3336] border-x-black py-3 px-7"
        >
          <div className="head w-full flex justify-between ">
            <div className="user_info flex gap-2">
              <div className="img w-fit overflow-hidden ">
                <img
                  alt=""
                  draggable="true"
                  src={i.user_img}
                  className="w-[34px] object-cover rounded-full"
                />
              </div>
              <div className="about_user&post flex flex-col gap-.5">
                <div className="info_user_largescreen hidden md:block  space-x-2">
                  <span className="font-medium"> {i.user_name}</span>
                  <span className="text-sm text-gray-500">{i.user_id}</span>
                  <span className="text-sm text-gray-500">
                    {i.post_time} ago
                  </span>
                </div>

                <div className=" block md:hidden info_user_mobile space-x-2">
                  <div className="flex flex-col">
                    <span className="font-medium"> {i.user_name}</span>
                    <div className="user_site_info">
                      <span className="text-sm text-gray-500">{i.user_id}</span>
                      <span className="text-sm text-gray-500">
                        {i.post_time} ago
                      </span>
                    </div>
                  </div>
                </div>

                <div className="post_heading">
                  <span className="text-sm">{i.topic}</span>
                </div>
              </div>
            </div>
            <div className="head_img flex gap-4">
              <span className="text-gray-500 text-xl ">
                <IoMdChatbubbles />
              </span>
              <span className="text-gray-500 text-xl ">
                <CgMoreO />
              </span>
            </div>
          </div>

          <div className="des_post w-full space-y-4 pl-14 py-6">
            <p>{i.des1}</p>
            <p>{i.des2}</p>
            <p>{i.des3}</p>

            <div className="post_img w-[80%] border border-[#2F3336] rounded-xl">
              {i.type === "image" ? (
                <img
                  src={i.post}
                  alt="post"
                  className="w-full object-contain rounded-xl "
                />
              ) : i.id === 5 || i.id === 6 || i.id === 7 ? (
                <video
                  ref={(e) => (videoRef.current[index] = e)}
                  // storing actual video element in videoRef and index= actual index no. of video
                  //,current =>  It stores the actual value  ,It is mutable (can change without re-render)  , React does not reset it on every render

                  onPlay={() => handelplay(index)}
                  src={i.post}
                  controls
                  className=" w-full h-[35vh]  object-contain rounded-xl"
                ></video>
              ) : (
                <video
                  ref={(e) => (videoRef.current[index] = e)}
                  onPlay={() => handelplay(index)}
                  src={i.post}
                  controls
                  className=" w-full  object-contain rounded-xl"
                ></video>
              )}
            </div>
          </div>

          <div className="post_details flex justify-around">
            <div className="post_single_info flex justify-center items-center gap-2">
              <span>
                <IoChatbubbleOutline className="text-gray-500 font-medium" />
              </span>
              <span className="text-gray-500 font-medium">
                {i.post_comment}
              </span>
            </div>
            <div className="post_single_info flex justify-center items-center gap-2">
              <span>
                <MdReviews className="text-gray-500" />
              </span>
              <span className="text-gray-500 font-medium">{i.post_views}</span>
            </div>
            <div className="post_single_info flex justify-center items-center  gap-2">
              <span>
                <AiFillHeart className="text-gray-500 font-medium" />
              </span>
              <span className="text-gray-500 font-medium">{i.post_like}</span>
            </div>
            <div className="post_single_info flex justify-center items-center gap-2">
              <span>
                <FaShareAlt className="text-gray-500 font-medium"></FaShareAlt>
              </span>
              <span className="text-gray-500 font-medium">
                {i.post_sharing}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Home_mid;

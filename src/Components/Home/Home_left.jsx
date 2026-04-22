import React from "react";
import { FaXTwitter } from "react-icons/fa6";
import { GoHomeFill } from "react-icons/go";
import { IoSearch } from "react-icons/io5";
import { IoMdNotifications } from "react-icons/io";
import { IoChatbubbleOutline } from "react-icons/io5";
import { SlUserFollow } from "react-icons/sl";
import { FaRegBookmark } from "react-icons/fa";
import { LuRocket } from "react-icons/lu";
import { CgProfile } from "react-icons/cg";
import { CgMoreO } from "react-icons/cg";
import { BsThreeDots } from "react-icons/bs";

const Home_left = () => {
  const sidebar = [
    { id: 1, title: "Home", img: <GoHomeFill /> },
    { id: 2, title: "Explore", img: <IoSearch /> },
    { id: 3, title: "Notification", img: <IoMdNotifications /> },
    { id: 4, title: "Follow", img: <SlUserFollow /> },
    { id: 5, title: "Chart", img: <IoChatbubbleOutline /> },
    { id: 6, title: "Bookmarks", img: <FaRegBookmark /> },
    { id: 7, title: "Creator studio", img: <LuRocket /> },
    { id: 8, title: "Profile", img: <CgProfile /> },
    { id: 9, title: "More", img: <CgMoreO /> },
  ];

  return (
    <div className="home-left flex flex-col sm:items-center md:items-start md:px-8 lg:items-center py-2 gap-4 ">
      <ul className="flex flex-col gap-3 ">
        <li className="text-4xl py-2 md:px-3 lg:px-6 ">
          <FaXTwitter />
        </li>
        {sidebar.map((i) => (
          <li key={i.id} className="group flex gap-5  items-center py-2 md:px-3 lg:px-6  hover:bg-slate-900 rounded-full">
            <span className="text-2xl  font-medium ">{i.img}</span>
            <span className="hidden lg:block text-xl font-medium ">{i.title}</span>

          </li>
        ))}
      </ul>
      <div className="btn w-full flex justify-center md:py-5">
        <button className="w-[70%] md:h-[50px] py-2  bg-white rounded-full text-black sm:text-xs font-medium md:text-sm lg:font-bold lg:hover:font-extrabold hover:bg-slate-200 ">
          Post
        </button>
      </div>

      <div className="user_details w-full flex sm:justify-center justify-start  2xl:justify-end  lg:px-1 mt-19 md:mt-32 ">
        <button className=" lg:w-full 2xl:w-[90%]  h-[62px] flex  gap-1 justify-start 2xl:justify-between items-start 2xl:px-2 py-2 2xl:gap-3 hover:bg-gray-900 rounded-full  ">
          <div className="user flex md:gap-1 lg:gap-3">
            <div className="img w-10">
              <img
                alt="Arijit Pramanik"
                draggable="true"
                src="https://pbs.twimg.com/profile_images/2042180933348982785/cJiNwIa1_normal.jpg"
                className="w-full object-contain rounded-full"
              />
            </div>
            <div className="user_info flex flex-col items-start">
              <span className="hidden lg:block text-sm xl:font-medium 2xl:font-bold">ArijitPramanik</span>
              <span className="hidden lg:block text-sm">arijit129@</span>
            </div>
          </div>
          <span className=" hidden lg:block pt-1.5 lg:text-sm lg:font-medium">
            <CgMoreO />
          </span>
        </button>
      </div>
    </div>
  );
};

export default Home_left;

import React from "react";
import Home_left from "./Home_left";
import Home_mid from "./Home_mid";
import Home_right from "./Home_right";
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

const Home = () => {
  const footer_icons = [
    { id: 1, img: <GoHomeFill /> },
    { id: 2, img: <IoSearch /> },
    { id: 5, img: <IoChatbubbleOutline /> },
    { id: 7, img: <LuRocket /> },
    { id: 8, img: <CgProfile /> },
    { id: 9, img: <CgMoreO /> },
  ];

  return (
    <div className="home container mx-auto flex relative">
      <section className="hidden sm:block sm:w-[10%] md:w-[16vw]  lg:w-[17vw] 3xl:w-[18vw]  fixed top-0 md:left-[calc((100vw-990px)/2)] lg:left-[calc((100vw-1310px)/2)] xl:left-[calc((100vw-1600px)/2)]  h-screen z-50  " >
        {/* h-screen → stretch full height of the screen */}
        <Home_left />
      </section>

      <section className="xs:w-[100%] m-1 sm:w-[87%] md:w-[50vw]  xl:w-[60vw] 3xl:[60vw] sm:border  border-y-black border-x-[#2F3336] sm:ml-[12vw] md:ml-[20vw] xl:ml-[17vw] 2xl:ml-[22vw] 3xl:ml-[29vw]">
        <Home_mid />
      </section>

      <section className=" hidden md:block md:w-[28vw] xl:w-[23vw] 3xl:w[23vw] ">
        <Home_right />
      </section>

      <div className="  home_footer w-full  block sm:hidden fixed left-2 right-2 bottom-0 z-30  ">
        <div className="icons w-full h-[58px] flex justify-around items-center bg-black opacity-90 backdrop-blur-3xl">
        {footer_icons.map((i)=>(
          <span key={i.id} className="font-bold text-2xl ">{i.img}</span>

        ))}
        </div>
      </div>
    </div>
  );
};

export default Home;

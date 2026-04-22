import React from "react";

const Follow = () => {
  const follow = [
    {
      id: 1,
      img: "https://pbs.twimg.com/profile_images/1308769664240160770/AfgzWVE7_normal.jpg",
      name: "Bill Gates",
      des: "Bill Gates",
    },
    {
      id: 1,
      img: "https://pbs.twimg.com/profile_images/1691055186981031936/YzOL_Gr0_normal.jpg",
      name: "Bill Gates",
      des: "Bill Gates",
    },
    {
      id: 1,
      img: "https://pbs.twimg.com/profile_images/2034161873600581632/Akf6D2-n_normal.jpg",
      name: "Bill Gates",
      des: "Bill Gates",
    },
  ];
  return (
    <div className="whome_follow w-[86%] border border-[#2F3336] rounded-2xl px-5 py-4 space-y-5 ">
      <ul className="space-y-7">
        {follow.map((i) => (
          <li key={i.id} className="flex justify-between">
            <div className="details flex gap-3 ">
              <div className="img w-8 rounded-full">
                <img
                  src={i.img}
                  alt="image"
                  className=" w-fit object-contain rounded-full"
                />
              </div>
              <div className="details flex flex-col ">
                <span>{i.name}</span>
                <span className="text-sm text-[#4e5155]">{i.des}</span>
              </div>
            </div>

            <button className="bg-white rounded-full text-black w-20 h-8 text-sm font-bold">
              Follow
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Follow;

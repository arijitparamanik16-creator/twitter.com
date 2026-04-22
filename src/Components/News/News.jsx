import React from "react";

const News = () => {
  const news = [
    {
      id: 1,
      title:
        "Spider-Man: Beyond the Spider-Verse Unveils Footage and June 2027 Date ",
      date: "4 days ago",
      post: "23.6k posts",
    },
    {
      id: 2,
      title:
        "Spider-Man: Beyond the Spider-Verse Unveils Footage and June 2027 Date ",
      date: "4 days ago",
      post: "23.6k posts",
    },
    {
      id: 3,
      title:
        "Spider-Man: Beyond the Spider-Verse Unveils Footage and June 2027 Date ",
      date: "4 days ago",
      post: "23.6k posts",
    },
  ];
  return (
    <div className="news w-[86%] border border-[#2F3336] rounded-2xl px-5 py-4 space-y-5 ">
      <h2 className="text-xl font-bold">Today’s News</h2>
      {news.map((i) => (
        <div key={i.id} className="info space-y-1.5">
          <p className="font-medium">{i.title}</p>
          <div>
            <span className="text-[#4e5155]">{i.date}</span>
            <span className="text-[#4e5155]">{i.post}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default News;

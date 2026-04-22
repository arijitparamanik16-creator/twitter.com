import React from 'react'

const Incidents = () => {
      const incident = [
    {
      id: 1,
      title: "Trending in India",
      sender: "#YogeshJoshi89",
    },
    {
      id: 2,
      title: "Sports Trendings",
      sender: "#CR7",
    },
    {
      id: 3,
      title: "Trending in Japan",
      sender: "@MashashiKishimoto",
    },
  ];
  return (
      <div className="incident w-[86%] border border-[#2F3336] rounded-2xl px-5 py-4 space-y-5 ">
      <h2 className="text-xl font-medium">What's Happening</h2>
      {incident.map((i) => (
        <div key={i.id} className="info space-y-2">
          <p className="text-sm text-[#4e5155]">{i.title}</p>
          <p className="font-medium">{i.sender}</p>
        </div>
      ))}
      <span className="text-blue-700 cursor-pointer">show more</span>
    </div>
  )
}

export default Incidents

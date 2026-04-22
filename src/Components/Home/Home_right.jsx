import React from 'react'
import { CiSearch } from "react-icons/ci";
import News from '../News/News';
import Incidents from '../Incidents/Incidents';
import Follow from '../Follow/Follow';


const Home_right = () => {
  const discount=40;
  return (
    <div className='right_page flex flex-col justify-center items-center py-2 space-y-6  '>

      <div className="search_input w-[86%] h-10 flex items-center px-4 gap-2 border border-[#2F3336] rounded-full sticky top-0 backdrop-blur-3xl opacity-100  bg-black ">
        <span className='text-white'> <CiSearch /></span>
        <input type="text" placeholder='Search' className="border-none outline-none text-white bg-transparent " />
      </div>


      <div className="subscription w-[86%] flex flex-col gap-3.5  px-5 py-4 border border-[#2F3336] rounded-2xl">
        <div className='w-full flex  items-center space-x-2'>
          <h2 className='text-xl font-medium'>Subscribe to Premium</h2>
          <span className=' bg-green-900 text-green-300 rounded-full px-3 text-center  '>{discount}% off</span>
        </div>
        <p className='text-sm'>Get rid of ads, see your analytics, boost your replies and unlock 20+ features.</p>
        <button className=' w-2/5 md:w-[50%] 3xl:w-[50%] 3xl:px-2 h-9 bg-[#1d9bf0] rounded-full font-bold'>Subscribe</button>
      </div>

        <News/>

        <Incidents/>

        <Follow/>



    </div>

  )
}

export default Home_right

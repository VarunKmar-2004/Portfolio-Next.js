import React from 'react'
import Image from 'next/image'
import { FaUniversity } from 'react-icons/fa'
const About = () => {
  return (
    <div className='w-full flex flex-col sm:flex-row justify-center mx-auto sm:px-16 px-8 gap-10'>
      <div className="flex-1 flex justify-center items-center mt-8 transform transition hover:cursor-pointer hover:scale-105">
              <div className="relative w-[350px] h-[300px] sm:w-[380px] sm:h-[300px] overflow-hidden shadow-2xl shadow-[#161616]/20 dark:shadow-[#c74eec]/20 border-3 border-[#0e0d20] dark:border-white rounded-[24px]">
                <Image
                  src="/About_Pic.png" // Make sure to use the new image name
                  alt="Varun Kumar - Full-Stack Developer"
                  fill
                  className="object-cover rounded-[16px]"
                  quality={100}
                  priority // Load image faster as it's above the fold
                />
              </div>
            </div>
      <div className='flex-1 flex flex-col gap-2 mt-5'>
        <h1 className='text-left text-2xl font-extrabold sm:text-3xl text-blue-500 dark:text-[#0496ff]'>About <span className='text-black dark:text-white'>Me</span></h1>
        <p className='text-black dark:text-white sm:text-[17px] text-[15px] font-medium '>Hello! I&apos;m Varun Kumar, a passionate Full-Stack Developer with a specialize in the <span className='font-bold text-[#c64cf6]'>MERN</span> stack and <span className='font-bold text-[#c64cf6]'>Next.js</span>, focusing on writing clean, efficient, and scalable code. I thrive on solving complex problems and am constantly expanding my skillset to keep up with the latest industry trends.</p>
        <div className='flex flex-col gap-2'>
            <h1 className='text-[18px] sm:text-[20px] font-bold text-[#4e59c2fe]'>Education</h1>
            <div className='flex flex-col gap-2 sm:px-4 sm:py-2 px-2 py-2 rounded-[5px] bg-gray-700 shadow-md shadow-[#1e1e1e] sm:w-max w-auto text-white transform transition hover:cursor-pointer hover:scale-105'>
                <p className='font-medium text-[14px] sm:text-[16px]'>B.Tech Final Year Student in Information Technology at</p>
                <div className='flex flex-row items-center gap-3'>
                    <FaUniversity className='text-[24px]'/>
                    <p className='text-[15px] sm:text-[17px] font-medium'>JNTU-GV University College Of Engineering Vizianagaram</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default About
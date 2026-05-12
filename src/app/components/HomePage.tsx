'use client'
import React from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import Image from 'next/image'
const HomePage = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-center items-center max-w-7xl px-4 sm:gap-16 gap-8'>
       <div className='flex-1 flex flex-col gap-2 max-w-xl'>
         <h1 className='text-2xl sm:text-3xl text-[#0e0d20] dark:text-white font-extrabold'>Hi , Iam Varun Kumar</h1>
         <p className='flex flex-row items-center gap-2 text-[15px] sm:text-[17px] font-bold'>
          <span className='text-[#f4710e] text-lg sm:text-xl'>Full-Stack Developer (MERN + Next.js)</span>
         </p>
         <p className='text-[#0e0d20] dark:text-gray-200 text-[15px] sm:text-[16px] font-medium'>
          Passionate about building modern, responsive, and scalable web applications. With a strong focus on clean design and performance, I enjoy turning ideas into functional products that provide great user experiences.
         </p>
         <div className='flex gap-6 mb-4 mt-2 text-[25px]'>
          <a href="https://github.com/VarunKmar-2004" target="_blank" rel="noopener noreferrer" className="dark:hover:text-gray-400 hover:text-gray-600 transition-colors text-black dark:text-white"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/sunkaraboina-varun-kumar-444337257/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors text-blue-500 dark:text-white"><FaLinkedin /></a>
          <a href="https://leetcode.com/u/Varun694/" target="_blank" rel="noopener noreferrer" className="hover:text-orange-600 transition-colors text-orange-500 dark:text-white"><SiLeetcode /></a>
         </div>
         <div className='flex flex-row items-center  gap-4'>
          <a href='/VarunKumarResume.pdf' className='px-3 py-1 bg-blue-600 text-black dark:text-white text-[14px] sm:text-[16px] font-semibold rounded-[5px] hover:bg-blue-700 hover:rounded-none transform transition hover:cursor-pointer hover:scale-105'>My Resume</a>
          <button onClick={()=>{document.getElementById('projects')?.scrollIntoView({behavior:'smooth'})}} className='px-3 py-1 bg-[#c74eec] text-black dark:text-white text-[14px] sm:text-[16px] font-semibold rounded-[5px] hover:bg-[#a10acf] hover:rounded-none transform transition hover:cursor-pointer hover:scale-105'>View Projects</button>
         </div>
       </div>
       <div className="flex-1 flex justify-center items-center mt-8">
        <div className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 aspect-square rounded-full overflow-hidden shadow-2xl shadow-[#161616]/30 dark:shadow-[#c74eec]/20 border-3 border-[#0e0d20] dark:border-white">
          <Image
            src="/Portfolio_Pic.png"
            alt="Varun Kumar - Full-Stack Developer"
            fill
            className="object-cover"
            quality={100}
            priority
          />
        </div>
      </div>
    </div> 
  )
}

export default HomePage
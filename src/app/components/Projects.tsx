import React from 'react'
import { ProjectDetails } from '@/data/skillsData'
import Image from 'next/image'
const Projects = () => {
  return (
    <div className='w-full flex flex-col items-center mx-auto sm:px-16 px-8 gap-8'>
        <h1 className='text-left text-2xl font-extrabold sm:text-3xl dark:text-[#0496ff] text-blue-600'>My Projects</h1>
        <div className='flex flex-col sm:flex-row justify-center flex-wrap gap-6 px-2 py-2'>
            {ProjectDetails.map((project)=>(
                <div key={project.id} className='flex flex-col gap-2 px-2 py-2 dark:bg-[#2c2b2b] bg-gray-200 sm:w-[300px] w-[300px] rounded-[10px] border-2 dark:border-emerald-500 border-black shadow-md dark:shadow-[#251b2f] shadow-[#0e0d20]/20 transform transition hover:cursor-pointer hover:scale-105'>
                    <div className='relative w-full h-[150px] sm:h-[180px]'>
                        <Image src={project.image} alt={project.name} fill className='bg-cover rounded-[6px]' />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <h1 className='text-[16px] sm:text-[18px] font-bold dark:text-white text-black'>{project.name}</h1>
                        <div className='flex flex-row items-center gap-3'>
                            {project.stack.map((tech)=>(
                                <p key={tech} className='px-2 py-[1px] dark:bg-purple-400 bg-[#e125fa] text-[14px] sm:text-[16px] font-bold dark:text-white text-black rounded-[4px] hover:cursor-pointer'>{tech}</p>
                            ))}
                        </div>
                        <p className='dark:text-gray-300 text-gray-700 text-[13px] sm:text-[15px] font-medium break-all'>{project.shortDescription}</p>
                        <div className='flex flex-row justify-between items-center mt-1 px-4'>
                            <a href={project.live} target='_blank' className='px-2 py-1 dark:text-white text-gray-800 text-[13px] sm:text-[15px] font-bold dark:bg-emerald-500 bg-[#3074fb] rounded-[5px]'>Visit live</a>
                            <a href={project.repo} target='_blank' className='px-2 py-1 dark:text-white text-gray-800 text-[13px] sm:text-[15px] font-bold dark:bg-emerald-500 bg-[#3074fb] rounded-[5px]'>Github</a>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Projects
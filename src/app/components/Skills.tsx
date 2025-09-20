import React from 'react'
import { SkillsSection } from "@/data/skillsData";
const Skills = () => {
  return (
    <div className='w-full flex flex-col items-center mx-auto sm:px-16 px-8 gap-8'>
      <h1 className='text-left text-2xl sm:text-3xl font-extrabold dark:text-[#0496ff] text-blue-500'><span className='text-black dark:text-white'>My</span> Skills</h1>
      <div className='flex flex-col sm:flex-row justify-center flex-wrap gap-6 px-2 py-2'>
        {SkillsSection.map((category)=>(
          <div key={category.category} className='flex flex-col  gap-2 px-2 py-2 dark:bg-[#191818] bg-gray-200 sm:w-[250px] w-[300px] shaadow-md dark:shadow-[#c74eec]/20 shadow-[#161616]/20 rounded-[5px] border-2 dark:border-emerald-500 border-black transform transition hover:cursor-pointer hover:scale-105'>
             <h1 className='text-md sm:text-lg font-bold text-black dark:text-white text-center border-b-2 dark:border-b-white border-b-black py-2 px-1 mb-2'>{category.category}</h1>
             <div className='flex flex-col items-center gap-2'>
              {category.skills.map((skill)=>(
                <p key={skill.name} className='flex flex-row items-center gap-2 text-left dark:text-emerald-500 text-[#0e0d20]'>
                  <skill.icon style={{color:skill.color}} className='text-[16px] sm:text-[18px]'/>
                  <span className='text-md sm:text-lg'>{skill.name}</span>
                </p>
              ))}
             </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Skills
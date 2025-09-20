'use client'
import { useTheme } from 'next-themes';
import React,{useState,useEffect} from 'react'
import { Link } from "react-scroll";
import { FaMoon, FaSun } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";
const Navbar = () => {
  const [active,setActive]=useState('home')
  const [menuOpen,setMenuOpen]=useState(false)
  const {theme,setTheme}=useTheme()
  const [mount,setMount]=useState(false)
   useEffect(() => setMount(true), []);
  if (!mount) return null;
  const navItems=[
    {id:'home',Label:'Home'},
    {id:'about',Label:'About'},
    {id:'skills',Label:'Skills'},
    {id:'projects',Label:'Projects'},
    {id:'contact',Label:'Contact Me'}
  ]
  return (
    <div className='sm:px-6 px-4 py-2 sm:h-[60px] flex flex-row sm:justify-around justify-between gap-5  dark:bg-[#0e0d20] bg-white fixed w-full top-0 left-0 z-10'>
        <div className='px-1 py-1 sm:text-[24px] text-[21px] text-black dark:text-white font-bold'>
            <h1 className=''>Portfolio</h1>
        </div>
        <div className='flex sm:flex-row flex-row-reverse sm:justify-between items-center sm:gap-10 gap-2'>
          <ul className='hidden sm:flex flex-row justify-between items-center gap-10 text-[15px] sm:text-[17px] text-black dark:text-white font-bold'>
          {navItems.map((item)=>(
            <li key={item.id} className={`hover:cursor-pointer ${active===item.id?'bg-blue-500 px-2 py-1 rounded-[10px]':''}`}>
              <Link to={item.id} spy={true} smooth={true} offset={-70} duration={400} onSetActive={()=>setActive(item.id)}>{item.Label}</Link>
            </li>
          ))}
        </ul>
        <button className='sm:hidden px-2 py-1 hover:cursor-pointer'>{menuOpen?<FiX className='dark:text-white text-black text-3xl' onClick={()=>setMenuOpen(!menuOpen)}/>:<FiMenu onClick={()=>setMenuOpen(!menuOpen)} className='dark:text-white text-black text-3xl'/>}</button>
        <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="ml-2 p-2 rounded-full hover:cursor-pointer"
      >
        {theme === "dark" ? <FaSun size={18} className='text-yellow-300'/> : <FaMoon size={18} className='text-black'/>}
      </button>
        </div>
        <div
        className={`fixed top-0 left-0 h-full w-1/2 bg-white dark:bg-[#0e0d20] shadow-lg z-30 transform transition-transform duration-300 ease-in-out
        ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex flex-col gap-6 p-6 text-black dark:text-white font-bold text-lg">
          {navItems.map((item)=>(
            <Link
              key={item.id}
              to={item.id}
              spy={true}
              smooth={true}
              offset={-70}
              duration={400}
              onClick={()=>setMenuOpen(false)}
              onSetActive={()=>setActive(item.id)}
              className={`hover:cursor-pointer ${active===item.id?'bg-blue-500 px-2 py-1 rounded-[10px]':''}`}
            >
              {item.Label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Navbar
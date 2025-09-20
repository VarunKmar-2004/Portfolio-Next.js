import type { SkillsData } from "@/types/skills";
import { FaReact, FaNodeJs, FaPython, FaGitAlt, FaHtml5, FaCss3 } from "react-icons/fa";
import { 
  SiMongodb, SiExpress, SiNextdotjs, SiTypescript, 
  SiJavascript, SiTailwindcss, SiVercel, SiMysql, 
  SiRailway, SiC, SiNetlify 
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { MernProjectData } from "@/types/skills";
export const SkillsSection: SkillsData[] = [
  {
    category: "Programming Languages",
    skills: [
      { name: "JavaScript(ES6+)", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Python", icon: FaPython, color: "#3776AB" },
      { name: "C programming", icon: SiC, color: "#A8B9CC" }
    ]
  },
  {
    category: "Frontend",
    skills: [
      { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
      { name: "React.js", icon: FaReact, color: "#61DAFB" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3, color: "#1572B6" }
    ]
  },
  {
    category: "Backend and Databases",
    skills: [
      { name: "Node.js", icon: FaNodeJs, color: "#339933" },
      { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" }
    ]
  },
  {
    category: "Tools",
    skills: [
      { name: "VsCode", icon: VscVscode, color: "#007ACC" },
      { name: "Git & GitHub", icon: FaGitAlt, color: "#F05032" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      { name: "Railway", icon: SiRailway, color: "#0B0D0E" },
      { name: "Netlify", icon: SiNetlify, color: "#00C7B7" }
    ]
  }
];
export const ProjectDetails:MernProjectData[]=[
  {
    id:1,
    name:'Collaborative WhiteBoard',
    image:'/syncsketch.png',
    stack:['MERN','Socket.io','WebRTC'],
    shortDescription:'Designed and Developed an application to collaborate and share their thoughts on a shared white board.It also has realtime audio communication through WebRTC.',
    live:'https://white-board-eight-roan.vercel.app',
    repo:'https://github.com/VarunKmar-2004/WhiteBoard'
  },
  {
    id:2,
    name:'BlogVerse',
    image:'/Blog.png',
    stack:['MERN','Cloudinary','spline'],
    shortDescription:'Coded and Implemented a blog website to share the experiences in the college.Integrated AI for blog content creation to make users write blogs easily.',
    live:'https://blogverse-tau.vercel.app/',
    repo:'https://github.com/VarunKmar-2004/Blogverse'
  },
  {
    id:3,
    name:'Talkie-ChatApp',
    image:'/talkie.png',
    stack:['MERN','Socket.io','Cloudinary'],
    shortDescription:'Developed an application to chat with my friends privately where the conversations are secured.Messages are shared in real-time using Socket programming.',
    live:'https://talkie-a-real-time-chat-application.vercel.app',
    repo:'https://github.com/VarunKmar-2004/Talkie-a-real-time-chat-application'
  },
  {
    id:4,
    name:'Yukta Devsquad',
    image:'/devsquad.png',
    stack:['MERN'],
    shortDescription:'My first MERN web application,Crafted to monitor the events conducted by the clubs in the IT department of my college.Implemented basic CRUD operations through admin panel.',
    live:'https://yuktadevsquad.vercel.app/',
    repo:'https://github.com/devsquad-jntugv/devsquad'
  },
  {
    id:5,
    name:'Srikakulam',
    image:'/Srikakulam.png',
    stack:['React','TailwindCSS'],
    shortDescription:'Academic project, a website showcasing the details of a place(Srikakulam).Implemented amazing sliding animations and carousels.',
    live:'https://manasrikakulam.vercel.app/',
    repo:'https://github.com/VarunKmar-2004/Srikakulam_Website'
  },
  {
    id:6,
    name:'ITYUKTA 2K25',
    image:'/yukta.png',
    stack:['React','TailwindCSS'],
    shortDescription:'Designed and developed this react website for promoting our branch(IT) tech fest ITYUKTA.Implemented responsive for all screen sizes.',
    live:'https://ityukta2k25.jntugvcev.in/',
    repo:'https://github.com/devsquad-jntugv/ityukta2k25'
  },
]

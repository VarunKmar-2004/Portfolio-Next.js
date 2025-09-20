import { IconType } from "react-icons";
export type Skill={
    name:string;
    icon:IconType;
    color:string;
}
export type SkillsData={
    category:string;
    skills:Skill[];
}
export type MernProjectData={
    id:number;
    name:string;
    image:string;
    stack:string[];
    shortDescription:string;
    live:string;
    repo:string;
}
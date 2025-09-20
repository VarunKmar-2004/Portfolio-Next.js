import About from "./components/About";
import Contact from "./components/Contact";
import HomePage from "./components/HomePage";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
export default function Home() {
  return (
    <div className="dark:bg-[#0e0d20]">
      <section id='home' className="w-full px-4 py-8 sm:px-16  min-h-screen flex justify-center items-center mx-auto">
        <HomePage/>
      </section>
      <section id='about' className="w-full px-4 py-8 sm:px-16 mx-auto min-h-screen flex justify-center items-center">
        <About/>
      </section>
      <section id='skills' className="w-full px-4 py-8 sm:px-16 min-h-screen flex justify-center items-center mx-auto">
        <Skills/>
      </section>
      <section id='projects' className="w-full px-4 py-8 sm:px-16 min-h-screen flex justify-center items-center mx-auto">
        <Projects/>
      </section>
      <section id='contact' className="w-full px-4 py-8 sm:px-16 min-h-screen flex justify-center items-center mx-auto">
        <Contact/>
      </section>
    </div>
  );
}

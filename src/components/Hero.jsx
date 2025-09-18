import React, { useEffect, useState } from "react";
import { ReactTyped } from "react-typed";
import ResumeButton from "./ResumeButton";
import About from "./About";
import api from "../utils/api";


const Hero = () => {
  const [pic, setPic] = useState("");
  const [roles, setRoles]= useState([])

  useEffect(()=>{
    api.get('/display/profile-pic')
    .then(res=> setPic(res.data?.url))

    api.get('/display/roles')
    .then(res=>setRoles(res.data.map(r=> r.title)))
  }, [])

  return (
    <section id="hero" className="flex flex-col md:flex-row items-center justify-between pt-32 md:pt-40 pb-20 px-6 md:px-12 lg:px-20  bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" >
      <div className="text-center md:text-left md:w-1/2 space-y-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight"> Hi, I'm{" "} <br />
          <span className="text-blue-600"><span className="text-red-600">SUS</span> 
            <ReactTyped strings={["HANTH B"]} typeSpeed={100} backSpeed={100} backDelay={2000} loop />
          </span>
        </h1>

        <h2 className="text-lg md:text-2xl font-semibold text-gray-700 dark:text-gray-300">
          <ReactTyped strings={ roles } typeSpeed={60} backSpeed={40} backDelay={1500} loop />
        </h2>

        <div className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-lg mx-auto md:mx-0">
          {<About />}
        </div>

        <div className="flex justify-center md:justify-start gap-4">
          <a href="#top-projects" className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition transform hover:-translate-y-1" > View My Work </a>
          <ResumeButton /> 
          <a href="#contact" className="px-6 py-3 border border-blue-600 text-blue-600 dark:text-blue-400 font-medium rounded-lg hover:bg-blue-50 dark:hover:bg-gray-800 transition transform hover:-translate-y-1" > Contact Me </a>
        </div>
      </div>

      <div className="mt-12 md:mt-0 md:w-1/2 flex justify-center">
        <div className="relative">
          <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
          {pic ? (
            <img src={pic} alt="Sushanth" className="relative w-64 h-64 md:w-72 md:h-72 rounded-full shadow-xl object-cover border-4 border-blue-600"/>
          ) : (
            <div className="w-64 h-64 md:w-72 md:h-72 rounded-full bg-gray-300 dark:bg-gray-700 animate-pulse" />
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
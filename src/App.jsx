import React, { useEffect, useState } from "react";
import { Routes, Route, data } from "react-router-dom";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import AllProjects from "./components/AllProjects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Certification from "./components/Certification";
import Comments from "./components/Comments";
import Contact from "./components/Contact";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import EditAbout from "./components/EditAbout";
import EditSkills from "./components/EditSkills";
import EditProfilePic from "./components/EditProfilePic";
import EditRoles from "./components/EditRoles";
import EditResume from "./components/EditResume";
import EditProjects from "./components/EditProjects";
import EditTopProjects from "./components/EditTopProjects";
import ViewComments from "./components/ViewComments";
import EditExperience from "./components/EditExperience";
import EditEducation from "./components/EditEducation";
import EditCertificates from "./components/EditCertificates";
import EditContact from "./components/EditContact";
import Logout from "./components/LogoutButton";

import Section from "./components/Sections";
import { Github, Linkedin } from "lucide-react";
import api from "./utils/api";

function Home() {
  

  return (
    <div>
      <Hero />
      <Section id="skills" ><Skills /></Section>
      <Section id="top-projects" ><Projects /></Section>
      <Section id="experience" ><Experience /></Section>
      <Section id="education" ><Education /></Section>
      <Section id="certifications" ><Certification /></Section>
      <Section id="contact" ><Contact /></Section>
      <Section id="comments" ><Comments /></Section>
    </div>
  );
}

function SimpleFooter() {
  const [data, setData]= useState(null)

  useEffect(()=>{fetchData()}, [])

  const fetchData= async()=>{
    try{
      const res= await api.get('/display/contact')
      setData(res.data)
    }
    catch(err){
      console.error(err)
    }
  }

  return (
    <footer className="py-6 px-6 text-center bg-gradient-to-r from-gray-100 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 border-t dark:border-gray-700 mt-12 ">
      <p className="text-lg text-gray-700 dark:text-gray-300"> © {new Date().getFullYear()} - <span className="font-semibold text-blue-600 dark:text-blue-400">Sushanth</span></p>
      {data && <div className="mt-4 flex justify-center gap-6">
        <a href={data.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 transition text-gray-800 dark:text-gray-200 hover:underline"> GitHub
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"> <Github/>  </svg> </a>
        <a href={data.linkedIn} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition hover:underline"> LinkedIn 
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"> <Linkedin/> </svg> </a>
      </div>}
    </footer>
  );
}

export default function App() {
  const isAdminRoute = location.pathname.startsWith("/admin") || location.pathname.startsWith("/dashboard");

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-inter">
      {!isAdminRoute && <Header />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<AllProjects />} />
          
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/edit-bio" element={<EditAbout />} />
          <Route path="/dashboard/edit-skills" element={<EditSkills />} />
          <Route path="/dashboard/edit-profile-pic" element={<EditProfilePic />} />
          <Route path="/dashboard/edit-roles" element={<EditRoles />} />
          <Route path="/dashboard/edit-resume" element={<EditResume />} />
          <Route path="/dashboard/edit-projects" element={<EditProjects />} />
          <Route path="/dashboard/edit-top-projects" element={<EditTopProjects />} />
          <Route path="/dashboard/edit-experience" element={<EditExperience />} />
          <Route path="/dashboard/edit-education" element={<EditEducation />} />
          <Route path="/dashboard/edit-certificates" element={<EditCertificates />} />
          <Route path="/dashboard/edit-contact" element={<EditContact />} />
          <Route path="/dashboard/view-comments" element={<ViewComments />} />
          <Route path="/logout" element={<Logout />} />

          <Route path="*" element={<div className="p-10 text-center">404 — Page not found</div>} />
        </Routes>
        {!isAdminRoute && <SimpleFooter />}
      </main>
    </div>
  );
}

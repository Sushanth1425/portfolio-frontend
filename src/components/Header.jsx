import React, { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll= ()=> setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed w-full top-0 z-50 transition-all ${ scrolled ? "bg-white/90 dark:bg-gray-900/90 shadow-md backdrop-blur-md" : "bg-transparent"}`} >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-12 py-4">
        <div className="text-2xl font-bold text-blue-600">Sushanth</div>

        <nav className="flex gap-6 text-gray-700 dark:text-gray-200 font-medium">
          {[
            { id: "skills", label: "Skills" },
            { id: "top-projects", label: "Projects" },
            { id: "experience", label: "Experience" },
            { id: "education", label: "Education" },
            { id: "certifications", label: "Certifications" },
            { id: "comments", label: "Comment" },
          ].map((link) => (
            <a key={link.id} href={`#${link.id}`} className="relative group" >
              {link.label}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
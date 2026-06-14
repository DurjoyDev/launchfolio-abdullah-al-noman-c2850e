"use client";

"use client";
import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  
  const [isOpen, setIsOpen] = useState(false);
  

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-nav-bg)] backdrop-blur-md border-b" style={{borderColor:"var(--color-border)"}}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#hero" className="text-lg font-mono tracking-widest uppercase" style={{color:"var(--color-heading)"}}>
          [Abdullah]
        </a>
        
        <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest font-semibold">
          <a href="#about" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">About</a>
            <a href="#gallery" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">Gallery</a>
            <a href="#services" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">Services</a>
            <a href="#achievements" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">Achievements</a>
            <a href="#education" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">Education</a>
            <a href="#contact" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">Contact</a>
        </div>

        <button className="md:hidden text-xl" onClick={() => setIsOpen(!isOpen)} style={{color:"var(--color-heading)"}}>
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {isOpen && (
        <div className="border-b md:hidden bg-[var(--color-nav-bg)] px-6 py-4 flex flex-col gap-4" style={{borderColor:"var(--color-border)"}}>
          <a href="#about" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">About</a>
            <a href="#gallery" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">Gallery</a>
            <a href="#services" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">Services</a>
            <a href="#achievements" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">Achievements</a>
            <a href="#education" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">Education</a>
            <a href="#contact" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">Contact</a>
        </div>
      )}
    </nav>
  );
}
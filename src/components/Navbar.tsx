"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[var(--nav-bg)] backdrop-blur-md border-b border-[var(--border-color)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        <Link href="/" className="text-2xl font-extrabold text-[var(--foreground)]">
          ACM<span className="text-[var(--color-primary)]">AJCE</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8 text-lg font-semibold text-[var(--text-muted)]">
            <li><a href="#about" className="hover:text-[var(--color-primary)] transition-colors">About</a></li>
            <li><a href="#speakers" className="hover:text-[var(--color-primary)] transition-colors">Speakers</a></li>
            <li><a href="#schedule" className="hover:text-[var(--color-primary)] transition-colors">Schedule</a></li>
            <li><a href="#contact" className="hover:text-[var(--color-primary)] transition-colors">Contact</a></li>
          </ul>
          
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full hover:bg-[var(--border-color)] transition-colors text-[var(--foreground)]"
              aria-label="Toggle Dark Mode"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          )}
        </nav>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full text-[var(--foreground)]"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          )}
          <button onClick={toggleMenu} className="text-[var(--foreground)]">
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden fixed top-20 right-0 h-screen w-64 bg-[var(--card-bg)] shadow-xl transform transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <ul className="flex flex-col gap-6 p-8 text-xl font-semibold text-[var(--foreground)]">
          <li><a href="#about" onClick={toggleMenu}>About</a></li>
          <li><a href="#speakers" onClick={toggleMenu}>Speakers</a></li>
          <li><a href="#schedule" onClick={toggleMenu}>Schedule</a></li>
          <li><a href="#contact" onClick={toggleMenu}>Contact</a></li>
        </ul>
      </div>
    </header>
  );
}

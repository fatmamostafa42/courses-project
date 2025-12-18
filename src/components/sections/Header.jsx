
import * as React from "react";
export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0 font-bold text-xl text-primary">TOTC</div>

        {/* Navigation Links - Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#home"
            className="text-foreground hover:text-primary transition"
          >
            Home
          </a>
          <a
            href="#courses"
            className="text-foreground hover:text-primary transition"
          >
            Courses
          </a>
          <a
            href="#careers"
            className="text-foreground hover:text-primary transition"
          >
            Careers
          </a>
          <a
            href="#blog"
            className="text-foreground hover:text-primary transition"
          >
            Blog
          </a>
          <a
            href="#about"
            className="text-foreground hover:text-primary transition"
          >
            About Us
          </a>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
          <button className="text-foreground hover:text-primary transition font-medium">
            Login
          </button>
          <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-opacity-90 transition font-medium">
            Sign Up
          </button>
        </div>
      </nav>
    </header>
  );
}

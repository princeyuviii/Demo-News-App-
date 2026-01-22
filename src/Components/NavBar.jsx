import React from "react";
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="sticky top-0 z-50 bg-black text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1759/1759492.png"
            alt="App Logo"
            className="h-8 w-8 object-contain"
          />
          <span className="text-xl font-bold tracking-wide">News Demo App</span>
        </Link>

        {/* Navigation */}
        <ul className="flex gap-6 text-sm font-medium">
          <li>
            <Link to="/" className="transition hover:text-indigo-400">
              Home
            </Link>
          </li>
          <li>
            <Link to="/news" className="transition hover:text-indigo-400">
              News
            </Link>
          </li>
          <li>
            <Link to="/topics" className="transition hover:text-indigo-400">
              Topics
            </Link>
          </li>
          <li>
            <Link to="/weather" className="transition hover:text-indigo-400">
              Weather
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

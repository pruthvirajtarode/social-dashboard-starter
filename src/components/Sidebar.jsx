import React from "react";
import { NavLink } from "react-router-dom";

const linkClass =
  "block rounded-lg px-3 py-2 hover:bg-blue-50 hover:dark:bg-gray-800/60";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white dark:bg-gray-800 shadow-md p-6">
      <h2 className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 mb-8">
        Dashboard
      </h2>
      <nav className="space-y-1">
        <NavLink to="/" className={linkClass} end>🏠 Home</NavLink>
        <NavLink to="/analytics" className={linkClass}>📊 Analytics</NavLink>
        <NavLink to="/messages" className={linkClass}>💬 Messages</NavLink>
        <NavLink to="/settings" className={linkClass}>⚙️ Settings</NavLink>
      </nav>
    </aside>
  );
}

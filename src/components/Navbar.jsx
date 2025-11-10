import React from "react";
import DarkModeToggle from "./DarkModeToggle";
import { useApp } from "../context/AppContext";

export default function Navbar() {

  const { user } = useApp();

  return (
    <div className="flex justify-between items-center mb-8">
      <h1 className="text-2xl md:text-3xl font-semibold">
        Welcome back, {user.name.split(" ")[0]} 👋
      </h1>
      <div className="flex items-center gap-3">
        <input
          type="text"
          placeholder="Search…"
          className="px-4 py-2 border rounded-lg w-48 md:w-60 dark:bg-gray-800 dark:border-gray-700 focus:ring-2 focus:ring-blue-400"
        />
        <DarkModeToggle />
      </div>
    </div>
  );
}

import React from "react";

export default function Home() {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="p-6 bg-white dark:bg-gray-800 shadow rounded-lg">
          <p>Followers</p>
          <h3 className="text-3xl font-bold">12.5K</h3>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800 shadow rounded-lg">
          <p>Likes</p>
          <h3 className="text-3xl font-bold">48.2K</h3>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800 shadow rounded-lg">
          <p>Comments</p>
          <h3 className="text-3xl font-bold">3.1K</h3>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800 shadow rounded-lg">
          <p>Shares</p>
          <h3 className="text-3xl font-bold">1.2K</h3>
        </div>

      </div>
    </div>
  );
}

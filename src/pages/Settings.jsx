import React, { useState } from "react";

export default function Settings() {
  const [name, setName] = useState("Pruthviraj Tarode");
  const [email, setEmail] = useState("pruthvirajtarode456@gmail.com");
  const [notify, setNotify] = useState(true);
  const [privacy, setPrivacy] = useState("team");

  const save = (e) => {
    e.preventDefault();
    alert("Settings saved ✅ (demo)");
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">⚙️ Settings</h1>
        <p className="text-gray-600 dark:text-gray-300">Manage your profile and preferences.</p>
      </div>

      {/* Profile */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Profile</h2>
        <form onSubmit={save} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-500">Full Name</label>
            <input
              className="w-full mt-1 rounded-lg border border-gray-300 dark:border-gray-700 px-4 py-2 dark:bg-gray-900"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm text-gray-500">Email</label>
            <input
              type="email"
              className="w-full mt-1 rounded-lg border border-gray-300 dark:border-gray-700 px-4 py-2 dark:bg-gray-900"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="mt-2 px-5 py-2 rounded-lg bg-blue-600 text-white font-medium hover:opacity-90"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>

      {/* Preferences */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Preferences</h2>

        <div className="flex flex-col gap-4">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              className="h-4 w-4"
              checked={notify}
              onChange={e => setNotify(e.target.checked)}
            />
            <span>Email notifications for activity</span>
          </label>

          <div>
            <div className="text-sm text-gray-500 mb-1">Data visibility</div>
            <select
              value={privacy}
              onChange={e => setPrivacy(e.target.value)}
              className="rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 dark:bg-gray-900"
            >
              <option value="private">Private (only me)</option>
              <option value="team">Team (default)</option>
              <option value="public">Public (showcase)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

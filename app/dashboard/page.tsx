"use client";

import { useEffect, useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "@/app/lib/firebase";

const tasks = [
  "Create a simple HTML page with a heading and a paragraph.",
  "Style your page using basic CSS.",
  "Add a button using JavaScript.",
  "Deploy your site using Vercel.",
];

export default function Dashboard() {
  const [day, setDay] = useState(1);
  const [skill] = useState("Web Development");
  const [proofImage, setProofImage] = useState<File | null>(null);
  const [githubLink, setGithubLink] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    const savedDay = localStorage.getItem("day");
    if (savedDay) setDay(Number(savedDay));
  }, []);

  const task = tasks[day - 1];
  const progress = Math.round((day / tasks.length) * 100);

  function handleDone() {
    if (!proofImage && !githubLink.trim()) {
      alert("Please upload proof OR add GitHub/Live link");
      return;
    }
    if (day < tasks.length) {
      const nextDay = day + 1;
      setDay(nextDay);
      localStorage.setItem("day", String(nextDay));
      setProofImage(null);
      setGithubLink("");
      setDescription("");
    }
  }

  function handleReset() {
    setDay(1);
    localStorage.removeItem("day");
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Your Skill Sprint 🏃‍♀️</h1>
        <button
          onClick={() => signOut(auth)}
          className="login-btn"
        >
          Logout
        </button>
      </div>

      {/* PROGRESS */}
      <div className="mb-6">
        <div className="w-full bg-gray-300 rounded-full h-3">
          <div
            className="bg-green-600 h-3 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-sm text-gray-600 mt-1">
          {progress}% completed
        </p>
      </div>

      {/* TASK CARD */}
      <div className="card">
        <p className="text-sm text-gray-400 mb-1">Today's Task</p>
        <p className="mb-4">{task}</p>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => e.target.files && setProofImage(e.target.files[0])}
        />

        <input
          className="w-full border p-2 mt-3"
          placeholder="GitHub / Live link"
          value={githubLink}
          onChange={(e) => setGithubLink(e.target.value)}
        />

        <textarea
          className="w-full border p-2 mt-3"
          placeholder="What did you build?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {day < tasks.length ? (
          <button onClick={handleDone} className="mt-4 w-full bg-green-600 text-white p-3 rounded">
            Mark as Done
          </button>
        ) : (
          <button onClick={handleReset} className="mt-4 w-full bg-gray-800 text-white p-3 rounded">
            Restart Sprint
          </button>
        )}
      </div>
    </main>
  );
}

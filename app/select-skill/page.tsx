"use client";


import { useState } from "react";
import Link from "next/link";

export default function SelectSkill() {
  const [skill, setSkill] = useState("");

  function handleSelect(selectedSkill: string) {
    setSkill(selectedSkill);
    localStorage.setItem("skill", selectedSkill);
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">

      <h1 className="text-2xl font-bold mb-6">
        Choose Your Skill
      </h1>

      {/* Skill Buttons */}
      <button
        onClick={() => handleSelect("Web Development")}
        className={`mb-3 w-full max-w-sm py-3 rounded-xl border transition ${
          skill === "Web Development"
            ? "bg-black text-white"
            : "bg-white hover:bg-gray-100"
        }`}
      >
        Web Development
      </button>

      <button
        onClick={() => handleSelect("UI/UX Design")}
        className={`mb-3 w-full max-w-sm py-3 rounded-xl border transition ${
          skill === "UI/UX Design"
            ? "bg-black text-white"
            : "bg-white hover:bg-gray-100"
        }`}
      >
        UI/UX Design
      </button>

      <button
        onClick={() => handleSelect("Public Speaking")}
        className={`mb-3 w-full max-w-sm py-3 rounded-xl border transition ${
          skill === "Public Speaking"
            ? "bg-black text-white"
            : "bg-white hover:bg-gray-100"
        }`}
      >
        Public Speaking
      </button>

      {/* Start Button */}
      {skill && (
        <Link href="/dashboard">
          <button className="mt-6 px-6 py-3 bg-green-600 text-white rounded-xl">
            Start Sprint 🚀
          </button>
        </Link>
      )}

    </main>
  );
}

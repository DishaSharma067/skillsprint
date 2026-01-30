"use client";

import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/app/lib/firebase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  async function handleGoogleLogin() {
    try {
      await signInWithPopup(auth, googleProvider);
      router.push("/dashboard");
    } catch (err) {
      alert("Google login failed");
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#020617] via-[#050b2e] to-[#020617] px-6">

      {/* 🔥 CENTER OUT-OF-BOX HEADING */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 text-center z-20">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight
          bg-gradient-to-r from-purple-400 to-blue-500
          text-transparent bg-clip-text drop-shadow-lg">
          Skill Sprint
        </h1>
        <p className="mt-3 text-lg text-slate-300 tracking-wide">
          Build skills
        </p>
      </div>

      {/* LOGIN BOX */}
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2
        rounded-3xl overflow-hidden border border-slate-800
        shadow-[0_0_80px_rgba(139,92,246,0.15)]
        mt-32"> {/* 👈 stretch kam karne ke liye margin */}

        {/* LEFT */}
        <div className="p-12 flex flex-col justify-center bg-gradient-to-br from-[#0b1020] to-[#020617]">
          <span className="text-xs tracking-widest text-purple-400 mb-6 uppercase">
            SkillSprint 🚀
          </span>

          <h1 className="text-4xl font-bold text-white leading-tight mb-6">
            Build skills.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              Stay consistent.
            </span>
          </h1>

          <p className="text-slate-400 max-w-sm leading-relaxed">
            A focused daily sprint system to help you grow without burnout.
          </p>

          <div className="mt-10 h-[3px] w-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" />
        </div>

        {/* RIGHT */}
        <div className="p-12 flex flex-col justify-center bg-[#05060f] text-white">
          <h2 className="text-3xl font-semibold mb-2">Welcome back</h2>
          <p className="text-slate-400 mb-8">
            Login to continue your sprint
          </p>

          <div className="space-y-4">
            <input
              placeholder="Full Name"
              className="w-full bg-[#020617] border border-slate-700 rounded-xl px-4 py-3 text-sm placeholder-slate-500 focus:outline-none focus:border-purple-500 transition"
            />
            <input
              placeholder="Email Address"
              className="w-full bg-[#020617] border border-slate-700 rounded-xl px-4 py-3 text-sm placeholder-slate-500 focus:outline-none focus:border-purple-500 transition"
            />
            <input
              placeholder="Phone Number"
              className="w-full bg-[#020617] border border-slate-700 rounded-xl px-4 py-3 text-sm placeholder-slate-500 focus:outline-none focus:border-purple-500 transition"
            />
          </div>

          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-slate-800" />
            <span className="text-xs text-slate-500">OR</span>
            <div className="flex-1 h-px bg-slate-800" />
          </div>

          <button
            onClick={handleGoogleLogin}
            className="w-full py-3 rounded-xl font-medium text-sm
              bg-gradient-to-r from-purple-500 to-blue-500
              hover:opacity-90 transition shadow-lg shadow-purple-500/30"
          >
            Continue with Google
          </button>

          <p className="text-xs text-slate-500 mt-6 text-center">
            By continuing, you agree to our{" "}
            <span className="text-purple-400">Terms</span> &{" "}
            <span className="text-purple-400">Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  );
}

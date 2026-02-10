"use client";
import PastParticiple from "./PastParticiple";
import checkMistakes from "./checkMistakes";
import { useState } from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50 flex flex-col items-center">
      <div className="text-center mt-16 mb-10">
        <h1 className="text-5xl md:text-6xl font-extrabold text-amber-700 mb-4">
          We Love English Grammar Here!
        </h1>

        <p className="text-gray-600 text-lg">
          Train your irregular verbs like a pro 🚀
        </p>
      </div>

      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8">
        <PastParticiple />
      </div>
    </div>
  );
}

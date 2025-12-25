import React from "react";

export default function Footer() {
  return (
    <footer className="relative z-20 mt-24 bg-black/70 text-gray-400 text-sm">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <p className="mb-6">
          Questions? Call{" "}
          <a href="tel:0008009191743" className="hover:underline">
            000-800-919-1743
          </a>{" "}
          (Toll-Free)
        </p>

        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-4 gap-x-10 mb-8">
          <li className="hover:underline cursor-pointer">FAQ</li>
          <li className="hover:underline cursor-pointer">Help Centre</li>
          <li className="hover:underline cursor-pointer">Terms of Use</li>
          <li className="hover:underline cursor-pointer">Privacy</li>
          <li className="hover:underline cursor-pointer">
            Cookie Preferences
          </li>
          <li className="hover:underline cursor-pointer">
            Corporate Information
          </li>
        </ul>

        <select className="bg-black border border-gray-600 text-gray-300 px-3 py-2 rounded text-sm">
          <option>English</option>
          <option>हिन्दी</option>
        </select>
      </div>
    </footer>
  );
}

import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-slate-800 text-white">
      <div className="container mx-auto flex justify-between items-center px-4 py-5 h-14">
        {/* Logo */}
        <div className="font-bold text-2xl">
          <span className="text-green-500">&lt;</span>
          <span>Pass</span>
          <span className="text-green-500">OP/&gt;</span>
        </div>

        {/* GitHub Button */}
        <button className="flex items-center gap-2 bg-green-700 px-3 py-1 rounded-full border border-white hover:bg-green-600 transition">
          <img className="invert w-6" src="/icons/github.svg" alt="GitHub Logo" />
          <span className="font-semibold">GitHub</span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar

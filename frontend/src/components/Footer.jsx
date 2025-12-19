import React from 'react'

const Footer = () => {
  return (
    <div className="bg-slate-800 text-white flex flex-col justify-center items-center w-full py-1 ">

      {/* Logo */}
      <div className="font-bold text-2xl">
        <span className="text-green-500">&lt;</span>
        <span>Pass</span>
        <span className="text-green-500">OP/&gt;</span>
      </div>

      {/* Footer text */}
      <div className="flex items-center mt-2 text-lg">
        Created with
        <img className="w-7 mx-2" src="/icons/heart.png" alt="heart" />
        by <span className="ml-1 font-semibold">Nishank Mukhija</span>
      </div>

    </div>
  )
}

export default Footer

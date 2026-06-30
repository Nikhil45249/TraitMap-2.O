import React from 'react'

const Navbar = () => {
  return (
    <div>
      <div className='flex justify-between items-center text-[#DADADA] p-5'>

        {/* Logo */}
        <div className="inline-block font-sans">
          <span className="text-4xl font-bold tracking-tight text-white">
            Trait<span className="text-[#B83A2D]">Map</span>
          </span>
        </div>

        {/* Navbar */}
        <div className='flex gap-14 px-6 py-4 rounded-full bg-white/[0.05] backdrop-blur-2xl border border-[#B83A2D]/20 shadow-[0_0_45px_rgba(184,58,45,0.18)]'>

          <h2 className="relative cursor-pointer group active:scale-95 transition-all duration-300 hover:text-[#F6C8A8] hover:-translate-y-0.5">
            Home
            <span className="absolute left-1/2 bottom-[-7px] h-[2px] w-0 rounded-full bg-[#B83A2D] shadow-[0_0_12px_rgba(184,58,45,0.7)] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </h2>

          <h2 className="relative cursor-pointer group active:scale-95 transition-all duration-300 hover:text-[#F6C8A8] hover:-translate-y-0.5">
            How It Works
            <span className="absolute left-1/2 bottom-[-7px] h-[2px] w-0 rounded-full bg-[#B83A2D] shadow-[0_0_12px_rgba(184,58,45,0.7)] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </h2>

          <h2 className="relative cursor-pointer group active:scale-95 transition-all duration-300 hover:text-[#F6C8A8] hover:-translate-y-0.5">
            Campus Insights
            <span className="absolute left-1/2 bottom-[-7px] h-[2px] w-0 rounded-full bg-[#B83A2D] shadow-[0_0_12px_rgba(184,58,45,0.7)] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </h2>

          <h2 className="relative cursor-pointer group active:scale-95 transition-all duration-300 hover:text-[#F6C8A8] hover:-translate-y-0.5">
            Features
            <span className="absolute left-1/2 bottom-[-7px] h-[2px] w-0 rounded-full bg-[#B83A2D] shadow-[0_0_12px_rgba(184,58,45,0.7)] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </h2>

          <h2 className="relative cursor-pointer group active:scale-95 transition-all duration-300 hover:text-[#F6C8A8] hover:-translate-y-0.5">
            About Us
            <span className="absolute left-1/2 bottom-[-7px] h-[2px] w-0 rounded-full bg-[#B83A2D] shadow-[0_0_12px_rgba(184,58,45,0.7)] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </h2>

        </div>

        {/* Button */}
        <button
          className="group relative overflow-hidden rounded-xl border border-[#B83A2D]/30 bg-[#171312]/90 px-7 py-3 text-[#F6C8A8] font-semibold backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#F6C8A8] hover:text-white hover:shadow-[0_0_35px_rgba(184,58,45,0.35)]">

          {/* Glow */}
          <span className="absolute inset-0 bg-gradient-to-r from-[#B83A2D]/0 via-[#B83A2D]/15 to-[#F6C8A8]/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></span>

          {/* Text */}
          <span className="relative flex items-center gap-2">
            Get Started
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </span>

        </button>

      </div>
    </div>
  )
}

export default Navbar
import React from 'react'
import logos from '../../assets/traitmap-logo.png'

const Navbar = () => {
  return (
    <div>
      <div className='flex justify-between items-center text-[#DADADA] p-5'>
        <img src={logos} alt="image" className='object-cover h-16 w-auto rounded-2xl' />

        <div className='flex gap-14 px-6 py-4 rounded-full bg-white/[0.05] backdrop-blur-2xl bg-[#ffffff08] border border-[#FF6A00]/20 shadow-[0_0_45px_rgba(255,106,0,0.18)]'>

          <h2 className="relative cursor-pointer group active:scale-95 transition-all duration-300 hover:text-[#FF8C28]  hover:-translate-y-0.5">Home
            <span className="absolute left-1/2 bottom-[-7px] h-[2px] w-0 rounded-full bg-[#FF6A00] shadow-[0_0_10px_rgba(255,106,0,0.8)] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </h2>

          <h2 className="relative cursor-pointer group active:scale-95 transition-all duration-300 hover:text-[#FF8C28]  hover:-translate-y-0.5">How its Works
            <span className="absolute left-1/2 bottom-[-7px] h-[2px] w-0 rounded-full bg-[#FF6A00] shadow-[0_0_10px_rgba(255,106,0,0.8)] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </h2>

          <h2 className="relative cursor-pointer group active:scale-95 transition-all duration-300 hover:text-[#FF8C28]  hover:-translate-y-0.5">Campus Insights
            <span className="absolute left-1/2 bottom-[-7px] h-[2px] w-0 rounded-full bg-[#FF6A00] shadow-[0_0_10px_rgba(255,106,0,0.8)] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </h2>

          <h2 className="relative cursor-pointer group active:scale-95 transition-all duration-300 hover:text-[#FF8C28]  hover:-translate-y-0.5">Features
            <span className="absolute left-1/2 bottom-[-7px] h-[2px] w-0 rounded-full bg-[#FF6A00] shadow-[0_0_10px_rgba(255,106,0,0.8)] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </h2>

          <h2 className="relative cursor-pointer group active:scale-95 transition-all duration-300 hover:text-[#FF8C28]  hover:-translate-y-0.5">About Us
            <span className="absolute left-1/2 bottom-[-7px] h-[2px] w-0 rounded-full bg-[#FF6A00] shadow-[0_0_10px_rgba(255,106,0,0.8)] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </h2>

        </div>
        <button
          className="group relative overflow-hidden rounded-xl border border-[#FF6A00]/30 bg-[#17110C]/80 px-7 py-3 text-[#FFE7D1] font-semibold backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#FF8C28] hover:text-white hover:shadow-[0_0_35px_rgba(255,106,0,0.35)]">
          {/* Orange glow */}
          <span className="absolute inset-0 bg-gradient-to-r from-[#FF6A00]/0 via-[#FF6A00]/10 to-[#FF8C28]/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></span>
          {/* Button Text */}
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
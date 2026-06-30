import React from 'react'
import { UserRound, Lightbulb, Users, ChartColumn } from "lucide-react";
import map from '../../assets/Map-img.png'

const leftpart = () => {
  return (
    <div className="w-1/2  overflow-hidden relative rounded-2xl bg-white/[0.05] backdrop-blur-2xl border border-[#B83A2D]/20 shadow-[0_0_45px_rgba(184,58,45,0.18)]">
      <div className='w-full h-full'>
        <img src={map} alt="" className='w-full  h-full object-cover' />
        {/* live personality map section */}
        {/* Live Personality Map */}
        <div className="absolute top-8 left-8 z-20">

          <div className="flex items-start gap-3">

            {/* Live Dot */}
            <div className="relative mt-2">

              <span className="absolute w-3 h-3 rounded-full bg-[#B83A2D] animate-ping opacity-50"></span>

              <span className="relative block w-3 h-3 rounded-full bg-[#B83A2D] shadow-[0_0_12px_rgba(184,58,45,0.8)]"></span>

            </div>

            {/* Text */}
            <div>

              <h2 className="text-white text-xl font-semibold">
                Live Personality Map
              </h2>

              <p className="text-[#C7B7AB] text-sm">
                Real-time insights
              </p>

            </div>

          </div>

        </div>
        {/* Card 1 */}
        <div className="absolute float1 top-8 right-20 w-[245px] rounded-3xl bg-[#181312]/90 backdrop-blur-2xl border border-[#B83A2D]/20 px-5 py-4 shadow-[0_20px_50px_rgba(0,0,0,.45)] hover:scale-[1.03] transition-all duration-300">

          <div className="flex items-center justify-between">

            <div className="w-14 h-14 rounded-2xl bg-[#F6C8A8] flex justify-center items-center">
              <UserRound className="text-[#B83A2D]" size={28} />
            </div>

            <div className="flex-1 ml-4">

              <p className="text-xs text-[#D6CEC8]">
                Introverts
              </p>

              <div className="flex items-end justify-between">

                <h1 className="text-4xl font-bold text-white">
                  34%
                </h1>

                <svg width="58" height="18">
                  <path
                    d="M2 13 C12 5 22 15 32 8 C40 4 48 13 56 6"
                    stroke="#F6C8A8"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>

              </div>

            </div>

          </div>

        </div>

        {/* Card 2 */}
        <div className="absolute float2 left-8 top-48 w-[245px] rounded-3xl bg-[#181312]/90 backdrop-blur-2xl border border-[#B83A2D]/20 px-5 py-4 shadow-[0_20px_50px_rgba(0,0,0,.45)] hover:scale-[1.03] transition-all duration-300">

          <div className="flex items-center justify-between">

            <div className="w-14 h-14 rounded-2xl bg-[#F6C8A8]/10 flex justify-center items-center">
              <Lightbulb className="text-[#F6C8A8]" size={28} />
            </div>

            <div className="flex-1 ml-4">

              <p className="text-xs text-[#D6CEC8]">
                Creative Minds
              </p>

              <div className="flex items-end justify-between">

                <h1 className="text-4xl font-bold text-white">
                  27%
                </h1>

                <svg width="58" height="18">
                  <path
                    d="M2 13 C12 5 22 15 32 8 C40 4 48 13 56 6"
                    stroke="#F6C8A8"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>

              </div>

            </div>

          </div>

        </div>

        {/* Card 3 */}
        <div className="absolute float3 right-8 top-55 w-[245px] rounded-3xl bg-[#181312]/90 backdrop-blur-2xl border border-[#B83A2D]/20 px-5 py-4 shadow-[0_20px_50px_rgba(0,0,0,.45)] hover:scale-[1.03] transition-all duration-300">

          <div className="flex items-center justify-between">

            <div className="w-14 h-14 rounded-2xl bg-[#F6C8A8] flex justify-center items-center">
              <Users className="text-[#B83A2D]" size={28} />
            </div>

            <div className="flex-1 ml-4">

              <p className="text-xs text-[#D6CEC8]">
                Leaders
              </p>

              <div className="flex items-end justify-between">

                <h1 className="text-4xl font-bold text-white">
                  18%
                </h1>

                <svg width="58" height="18">
                  <path
                    d="M2 13 C12 5 22 15 32 8 C40 4 48 13 56 6"
                    stroke="#F6C8A8"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>

              </div>

            </div>

          </div>

        </div>

        {/* Card 4 */}
        <div className="absolute float4 bottom-35 left-1/2  w-[265px] rounded-3xl bg-[#181312]/90 backdrop-blur-2xl border border-[#B83A2D]/20 px-5 py-4 shadow-[0_20px_50px_rgba(0,0,0,.45)] hover:scale-[1.03] transition-all duration-300">

          <div className="flex items-center justify-between">

            <div className="w-14 h-14 rounded-2xl bg-[#F6C8A8] flex justify-center items-center">
              <ChartColumn className="text-[#B83A2D]" size={28} />
            </div>

            <div className="flex-1 ml-4">

              <p className="text-xs text-[#D6CEC8]">
                Analytical Thinkers
              </p>

              <div className="flex items-end justify-between">

                <h1 className="text-4xl font-bold text-white">
                  21%
                </h1>

                <svg width="58" height="18">
                  <path
                    d="M2 13 C12 5 22 15 32 8 C40 4 48 13 56 6"
                    stroke="#F6C8A8"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>

              </div>

            </div>

          </div>

        </div>
        {/* card end here */}

        {/* footer */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[88%] rounded-[24px] bg-[#181312]/85 backdrop-blur-2xl border border-[#B83A2D]/20 px-6 py-4 shadow-[0_20px_45px_rgba(0,0,0,.45)]">

          <div className="flex items-center justify-between">

            {/* Left */}

            <div>

              <p className="text-xs tracking-wider uppercase text-[#C7B7AB]">
                Students Mapped
              </p>

              <h1 className="mt-1 text-4xl font-bold text-white">
                15K+
              </h1>

            </div>

            {/* Center */}

            <div className="flex -space-x-3">

              <img
                src="https://i.pravatar.cc/100?img=5"
                className="w-11 h-11 rounded-full border-2 border-[#181312]"
              />

              <img
                src="https://i.pravatar.cc/100?img=15"
                className="w-11 h-11 rounded-full border-2 border-[#181312]"
              />

              <img
                src="https://i.pravatar.cc/100?img=25"
                className="w-11 h-11 rounded-full border-2 border-[#181312]"
              />

              <img
                src="https://i.pravatar.cc/100?img=35"
                className="w-11 h-11 rounded-full border-2 border-[#181312]"
              />

              <div className="w-11 h-11 rounded-full bg-[#B83A2D] border-2 border-[#181312] flex items-center justify-center text-sm font-semibold text-white">
                +99
              </div>

            </div>

            {/* Right */}

            <div className="flex flex-col items-end">

              <div className="flex items-center gap-2">

                <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse"></div>

                <span className="text-xs text-[#C7B7AB]">
                  LIVE
                </span>

              </div>

              <span className="mt-1 text-[#F6C8A8] font-semibold">
                98% Active
              </span>

            </div>

          </div>

          {/* Progress */}

          <div className="mt-4 h-[5px] rounded-full bg-[#2A2320] overflow-hidden">

            <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-[#B83A2D] via-[#D96C5B] to-[#F6C8A8]"></div>

          </div>

        </div>
        {/* end footer */}


      </div>
      <div></div>
    </div>
  )
}

export default leftpart
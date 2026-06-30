import React from 'react'
import { Users } from 'lucide-react'
import { HatGlasses } from 'lucide-react'
import { Brain } from 'lucide-react'
import { Activity } from 'lucide-react'

const rightpart = () => {
  return (
    <div className='w-1/2 p-10'>
      <div>

        <h4 className='mb-5 flex gap-3 items-center py-2 px-3 w-fit rounded-2xl bg-white/[0.05] backdrop-blur-2xl border border-[#B83A2D]/20 shadow-[0_0_45px_rgba(184,58,45,0.18)]'>
          <Users color="#B83A2D" />
          Made for College Students
        </h4>

        <h1 className="mb-5 text-5xl leading-tight font-bold">
          Discover Personalities.
          <br />
          Build <span className="text-[#B83A2D]">Meaningful Connections.</span>
        </h1>

        <h2 className='mb-5 text-gray-400 font-semibold'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad quo debitis assumenda molestiae ipsam hic aliquid accusamus, omnis tenetur aperiam, est dicta, asperiores ex ducimus officia cum quisquam illo! Minima iste distinctio rem incidunt? Illo delectus quis dolorum doloribus aliquam hic numquam porro magnam quia.
        </h2>

        <div className='mb-8 flex justify-start items-center gap-6'>

          <button className='active:scale-95 border rounded-xl px-6 py-3  text-[#B83A2D] hover:bg-[#C84B3C] transition-all duration-300 hover:text-white shadow-[0_0_25px_rgba(184,58,45,0.35)]  font-bold'>
            Take Personality Quiz →
          </button>

          <button className='active:scale-95 px-6 py-3 rounded-xl bg-white/[0.05] backdrop-blur-2xl border border-[#B83A2D]/20  font-bold hover:border-[#F6C8A8] hover:shadow-[0_0_30px_rgba(184,58,45,0.25)] transition-all duration-300'>
            Explore Campus
          </button>

        </div>

        <div className='mb-5 flex justify-between items-center'>

          <div className='flex gap-3 jus items-start'>
            <div className="w-11 h-11 rounded-full bg-[#B83A2D]/10 border border-[#B83A2D]/20 flex items-center justify-center"><HatGlasses className='text-[#F6C8A8]' size={25} /></div>
            <div>
              <h2 className='font-bold text-white text-shadow-white'>Anonymous</h2>
              <h3 className="text-gray-400">Your identity is safe</h3>
            </div>
          </div>

          <div className="w-px h-12 bg-[#B83A2D]/20"></div>

          <div className='flex gap-3 items-start'>
            <div className="w-11 h-11 rounded-full bg-[#B83A2D]/10 border border-[#B83A2D]/20 flex items-center justify-center"><Activity className='text-[#F6C8A8]' size={25} /></div>
            <div>
              <h2 className='font-bold text-white text-shadow-white'>No Pressure</h2>
              <h3 className="text-gray-400">Zero social pressure</h3>
            </div>
          </div>

          <div className="w-px h-12 bg-[#B83A2D]/20"></div>

          <div className='flex gap-3 items-start'>
            <div className="w-11 h-11 rounded-full bg-[#B83A2D]/10 border border-[#B83A2D]/20 flex items-center justify-center"><Brain size={22} className="text-[#F6C8A8]" /></div>
            <div>
              <h2 className='font-bold text-white text-shadow-white'>Meaningful</h2>
              <h3 className="text-gray-400">Real connections</h3>
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}

export default rightpart
import React from 'react'
import { ShieldCheck,UserRound,BookOpenText,Heart } from 'lucide-react'

const Card = () => {
    return (
        <div className='text-white flex flex-col justify-center p-5 gap-5 '>
            {/* Content Part */}
            <div className='text-center '>
                <h4 className='font-sans text-[#7f1d12]'>WHY TRAITMAP?</h4>
                <h2 className='text-2xl font-bold'>More Than Just A Social Platform</h2>
                <h3 className='font-light text-gray-400'>Designed for introverts, built for meaningful connections.</h3>
            </div>
            {/* Card Part */}
            <div className='flex gap-10 justify-center'>
                {/* Card 1 */}
                <div className='border border-[#5A3A2E] bg-[#111111] p-6 shadow-lg bg-black rounded-2xl w-72 p-5'>
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F6D2C3] border border-[#E8B39D]">
                        <ShieldCheck className="h-7 w-7 text-[#C85A3A]" strokeWidth={2.5} />
                    </div>
                    <h2 className="mt-5 text-xl font-semibold text-white">Privacy First</h2>
                    <h4 className="mt-3 text-sm leading-6 text-gray-400">Your identity stays completely<br />anonymous. You control what <br /> you share and what you don`t.</h4>

                </div>
                {/* Card 2 */}
                <div className='border border-[#5A3A2E] bg-[#111111] p-6 shadow-lg bg-black rounded-2xl w-72 p-5'>
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F6D2C3] border border-[#E8B39D]">
                        <UserRound className="h-7 w-7 text-[#C85A3A]" strokeWidth={2.5} />
                    </div>
                    <h2 className="mt-5 text-xl font-semibold text-white">Personality Insights</h2>
                    <h4 className="mt-3 text-sm leading-6 text-gray-400">Scientific personality assessment<br />to help you understand yourself <br />better.</h4>

                </div>
                {/* Card 3 */}
                <div className='border border-[#5A3A2E] bg-[#111111] p-6 shadow-lg bg-black rounded-2xl w-72 p-5'>
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F6D2C3] border border-[#E8B39D]">
                        <BookOpenText className="h-7 w-7 text-[#C85A3A]" strokeWidth={2.5} />
                    </div>
                    <h2 className="mt-5 text-xl font-semibold text-white">Campus Discovery</h2>
                    <h4 className="mt-3 text-sm leading-6 text-gray-400">Explore the personality landscape<br />of your campus with real-time<br />insights.</h4>

                </div>
                {/* Card 4 */}
                <div className='border border-[#5A3A2E] bg-[#111111] p-6 shadow-lg bg-black rounded-2xl w-72 p-5'>
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F6D2C3] border border-[#E8B39D]">
                        <Heart className="h-7 w-7 text-[#C85A3A]" strokeWidth={2.5} />
                    </div>
                    <h2 className="mt-5 text-xl font-semibold text-white">Meaningful Connections</h2>
                    <h4 className="mt-3 text-sm leading-6 text-gray-400">Find like-minded people based on<br />compatibility, not popularity or<br />social pressure.</h4>

                </div>
            </div>
        </div>
    )
}

export default Card
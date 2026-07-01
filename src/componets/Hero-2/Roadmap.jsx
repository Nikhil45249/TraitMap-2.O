import React from 'react'
import { ClipboardList, UserRound ,Users,MessageSquareMore } from 'lucide-react'

const Roadmap = () => {
    return (
        <div className='text-white p-5'>
            {/* Content Part */}
            <div className='text-center mb-5'>
                <h4 className='font-sans text-[#7f1d12]'>HOW IT<span className='text-[#F6D2C3]'> WORKS</span></h4>
                <h2 className=' text-2xl font-bold'>Simple Steps,Meaningful Connections</h2>
            </div>
            {/* Roadmap */}
            <div className="relative max-w-7xl mx-auto mt-5">

                {/* Dashed Line */}
                <div className="absolute top-8 left-[4%] right-[15%] border-t-3 border-dashed border-[#b45309]"></div>

                <div className="relative flex justify-between">

                    {/* Step 1 */}
                    <div className="w-64">
                        <div className="w-16 h-16 ml-12 rounded-full border border-[#b45309] bg-[#18110f] flex items-center justify-center shadow-[0_0_20px_rgba(234,88,12,.3)]">
                            <ClipboardList className="text-[#F6D2C3]" />
                        </div>

                        <p className="flex items-center gap-2 mt-2 text-[#F6D2C3]">
                            <span className="w-2 h-2 rounded-full bg-red-500"></span>
                            01
                        </p>

                        <h2 className="font-bold text-xl mt-2">Take the Quiz</h2>

                        <p className="text-gray-400 mt-2">
                            Answer simple questions about your personality,
                            interests and preferences.
                        </p>
                    </div>

                    {/* Step 2 */}
                    <div className="w-64">
                        <div className="w-16 h-16 ml-12 rounded-full border border-[#b45309] bg-[#18110f] flex items-center justify-center shadow-[0_0_20px_rgba(234,88,12,.3)]">
                            <UserRound className="text-[#F6D2C3]" />
                        </div>

                        <p className="flex items-center gap-2 mt-2 text-[#F6D2C3]">
                            <span className="w-2 h-2 rounded-full bg-red-500"></span>
                            02
                        </p>

                        <h2 className="font-bold text-xl mt-2">Get Your Insights</h2>

                        <p className="text-gray-400 mt-2">
                            Receive detailed personality analysis
                            and understand your uniques
                            traits.
                        </p>
                    </div>

                    {/* Step 3 */}
                    <div className="w-64">
                        <div className="w-16 h-16 ml-12 rounded-full border border-[#b45309] bg-[#18110f] flex items-center justify-center shadow-[0_0_20px_rgba(234,88,12,.3)]">
                            <Users  className="text-[#F6D2C3]" />
                        </div>

                        <p className="flex items-center gap-2 mt-2 text-[#F6D2C3]">
                            <span className="w-2 h-2 rounded-full bg-red-500"></span>
                            03
                        </p>

                        <h2 className="font-bold text-xl mt-2">Explore Campus</h2>

                        <p className="text-gray-400 mt-2">
                            See personality trends and discover like-
                            minded people around you.
                        </p>
                    </div>

                    {/* Step 4 */}
                    <div className="w-64">
                        <div className="w-16 h-16 ml-12 rounded-full border border-[#b45309] bg-[#18110f] flex items-center justify-center shadow-[0_0_20px_rgba(234,88,12,.3)]">
                            <MessageSquareMore className="text-[#F6D2C3]" />
                        </div>

                        <p className="flex items-center gap-2 mt-2 text-[#F6D2C3]">
                            <span className="w-2 h-2 rounded-full bg-red-500"></span>
                            04
                        </p>

                        <h2 className="font-bold text-xl mt-2">Connect & Chat</h2>

                        <p className="text-gray-400 mt-2">
                            Join communities and chat 
                            anonumously with people who
                            share your mindset.
                        </p>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default Roadmap
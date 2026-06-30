import React from 'react'
import Rightpart from './Rightpart'
import Leftpart from './Leftpart'

const Hero = () => {
  return (
    <div className='text-white   p-5 flex justify-between gap-10 h-[calc(100vh-125px)] mb-5'>
        <Rightpart />
        <Leftpart />
    </div>
  )
}

export default Hero
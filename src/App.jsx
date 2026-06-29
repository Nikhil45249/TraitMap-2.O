import React from 'react'
import Landingpage from './pages/Landingpage'

const App = () => {
  return (
    <div className='min-h-screen bg-[#090705] relative overflow-hidden
before:absolute before:inset-0
before:bg-[radial-gradient(circle_at_20%_20%,rgba(255,106,0,0.18)_0%,transparent_30%),radial-gradient(circle_at_80%_10%,rgba(255,140,40,0.12)_0%,transparent_25%),radial-gradient(circle_at_50%_80%,rgba(255,106,0,0.10)_0%,transparent_35%)]
before:pointer-events-none '>
      <Landingpage />
    </div>
  )
}

export default App
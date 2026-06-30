import React from 'react'
import Landingpage from './pages/Landingpage'

const App = () => {
  return (
    <div
      className="
      min-h-screen
      bg-[#090705]
      relative
      overflow-hidden

      before:absolute
      before:inset-0

      before:bg-[radial-gradient(circle_at_18%_18%,rgba(184,58,45,0.22)_0%,transparent_30%),radial-gradient(circle_at_82%_15%,rgba(246,200,168,0.10)_0%,transparent_28%),radial-gradient(circle_at_65%_45%,rgba(184,58,45,0.12)_0%,transparent_32%),radial-gradient(circle_at_50%_88%,rgba(184,58,45,0.20)_0%,transparent_35%),radial-gradient(circle_at_92%_85%,rgba(246,200,168,0.08)_0%,transparent_35%),radial-gradient(circle_at_10%_90%,rgba(184,58,45,0.14)_0%,transparent_40%)]

      before:pointer-events-none

      after:absolute
      after:inset-0
      after:bg-[linear-gradient(to_bottom,rgba(0,0,0,0)_0%,rgba(20,11,9,0.12)_45%,rgba(20,11,9,0.28)_100%)]
      after:pointer-events-none
      "
    >
      <Landingpage />
    </div>
  )
}

export default App
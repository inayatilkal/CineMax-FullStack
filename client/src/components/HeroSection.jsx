import React from 'react'
import { assets } from '../assets/assets'
import { ArrowRight, CalendarIcon, ClockIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const HeroSection = () => {

  const navigate = useNavigate()

  return (
    <div style={{ backgroundImage: `url(${assets.backgroundImage})` }} className='flex flex-col items-start justify-center gap-4 px-6 md:px-16 lg:px-36 bg-cover bg-center h-screen'>

      <div className="mt-20 w-fit select-none" style={{ fontFamily: "'Cinzel', serif" }}>

        {/* Avengers */}
        <h1
          className="text-5xl md:text-[76px] font-extrabold
    uppercase tracking-tight leading-none
    bg-gradient-to-b from-white via-slate-300 to-slate-500
    bg-clip-text text-transparent"
          style={{
            filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.8))"
          }}
        >
          Avengers
        </h1>

        {/* Gradient Divider */}
        <div className="h-[2px] w-full my-3 bg-gradient-to-r
    from-transparent via-emerald-300 to-transparent
    shadow-[0_0_10px_#4ade80]"
        />

        {/* Doomsday */}
        <h1
          className="text-4xl md:text-[65px] font-extrabold
    uppercase tracking-[0.06em] leading-none
    bg-gradient-to-b from-green-100 via-green-400 to-emerald-700
    bg-clip-text text-transparent"
          style={{
            filter: "drop-shadow(0 0 12px rgba(74,222,128,0.45))"
          }}
        >
          Doomsday
        </h1>

        {/* Bottom Divider */}
        <div className="h-[2px] w-full mt-4 mb-5 bg-gradient-to-r
    from-transparent via-emerald-400 to-transparent"
        />

      </div>


      <div className="flex items-center gap-4 w-fit px-5 py-3
  bg-black/40 backdrop-blur-md rounded-xl
  border border-emerald-400/20
  shadow-[0_4px_20px_rgba(0,0,0,0.3)]
  text-sm md:text-base">

        {/* Movie Genre */}
        <div className="flex items-center gap-2
    text-emerald-300 font-semibold tracking-wide">
          <span>Sci-Fi</span>
          <span className="w-1 h-1 rounded-full bg-emerald-400" />
          <span>Action</span>
          <span className="w-1 h-1 rounded-full bg-emerald-400" />
          <span>Adventure</span>
        </div>

        {/* Vertical Divider */}
        <div className="h-5 w-px bg-white/25" />

        {/* Release Year */}
        <div className="flex items-center gap-2 text-gray-100 font-medium">
          <CalendarIcon
            className="w-5 h-5 text-emerald-400
      drop-shadow-[0_0_5px_rgba(52,211,153,0.6)]"
          />
          <span>2026</span>
        </div>

        {/* Vertical Divider */}
        <div className="h-5 w-px bg-white/25" />

        {/* Movie Duration */}
        <div className="flex items-center gap-2 text-gray-100 font-medium">
          <ClockIcon
            className="w-5 h-5 text-emerald-400
      drop-shadow-[0_0_5px_rgba(52,211,153,0.6)]"
          />
          <span className="whitespace-nowrap">2h 32m</span>
        </div>

      </div>
      <div className="relative max-w-md my-3">
        <p
          className="text-white/90 text-[15px] md:text-[17px]
    leading-[1.7] font-normal tracking-normal"
          style={{
            textShadow: "0 2px 6px rgba(0,0,0,0.95)"
          }}
        >
          Beloved heroes from{" "}
          <span className="text-emerald-300 font-medium">
            three distinct universes
          </span>{" "}
          are set on a deadly collision course and face an
          existential threat unlike anything they've ever encountered.
        </p>
      </div>
      <button onClick={() => navigate('/movies')} className='flex items-center gap-1 px-6 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer'>
        Explore Movies
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  )
}

export default HeroSection

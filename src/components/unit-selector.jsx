import React from 'react'
import { useAppContext } from '../context/AppContext'

export default function UnitSelector() {
  const { units, toggleUnits } = useAppContext()

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => toggleUnits('metric')}
        className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all cursor-pointer hover:scale-105
          ${
            units === 'metric'
              ? 'bg-white text-black'
              : 'bg-[#4a5361] text-white'
          }
        `}
      >
        °C
      </button>

      <button
        onClick={() => toggleUnits('imperial')}
        className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all cursor-pointer hover:scale-105
          ${
            units === 'imperial'
              ? 'bg-white text-black'
              : 'bg-[#4a5361] text-white'
          }
        `}
      >
        °F
      </button>
    </div>
  )
}

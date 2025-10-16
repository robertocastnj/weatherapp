import React from 'react'
import { useAppContext } from '../context/AppContext'
import { formatDate } from '../functions/wheather'

export default function WeatherCard({ day, tempHigh, tempLow, icon }) {
  const iconName = `/weather/${icon}.png`
  const { units } = useAppContext()

  return (
    <div className="bg-[#1E213A] rounded-lg p-4 text-center">
      {/* date */}
      <p className="text-gray-300 text-sm">
        {day == 'Tomorrow' ? 'Tomorrow' : formatDate(day)}
      </p>

      {/* Icon */}
      <div className="flex-1 flex items-center justify-center w-full">
        <img
          src={iconName}
          alt="weather"
          className="object-contain w-20 h-20"
        />
      </div>

      {/* Temperatures*/}
      <div className="flex items-center justify-center gap-2 mt-2">
        <span className="text-white font-semibold">
          {units === 'imperial' ? `${tempHigh}°F` : `${tempHigh}°C`}
        </span>
        <span className="text-gray-400">
          {units === 'imperial' ? `${tempLow}°F` : `${tempLow}°C`}
        </span>
      </div>
    </div>
  )
}

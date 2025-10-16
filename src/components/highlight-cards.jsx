import React from 'react'

export default function HighlightCard({
  title,
  value,
  unit,
  progress,
  direction,
}) {
  const getWindDirectionLabel = (degString) => {
    const deg = Number(degString)

    if (deg == 0) return 'N'
    if (deg > 0 && deg < 90) return 'NE'
    if (deg == 90) return 'E'
    if (deg > 90 && deg < 180) return 'SE'
    if (deg == 180) return 'S'
    if (deg > 180 && deg < 270) return 'SW'
    if (deg == 270) return 'W'
    if (deg > 270 && deg < 360) return 'NW'
    return '—'
  }
  const angle = getWindDirectionLabel(direction)

  return (
    <div className="bg-[#1E213A] rounded-lg p-6 flex flex-col items-center text-center">
      <p className="text-gray-400 mb-3">{title}</p>
      <p className="text-4xl font-bold mb-2">
        {value}
        <span className="text-lg font-normal ml-1">{unit}</span>
      </p>
      {progress && (
        <div className="w-full mt-3">
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>0</span>
            <span>50</span>
            <span>100</span>
          </div>
          <div className="bg-gray-700 h-2 rounded">
            <div
              className="bg-yellow-400 h-2 rounded"
              style={{ width: `${value}%` }}
            ></div>
          </div>
          <div className="flex justify-end text-gray-400 mt-1">
            <p>%</p>
          </div>
        </div>
      )}
      {title == 'Wind status' && (
        <div className="w-full flex items-center justify-center mt-3 gap-4">
          <div className="bg-[#626475] rounded-full p-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 -960 960 960"
              width="20"
              fill="white"
              style={{ transform: `rotate(${direction}deg)` }}
              className="transition-transform duration-300"
            >
              <path d="m190-120-30-30 320-730 320 730-30 30-290-132-290 132Z" />
            </svg>
          </div>
          <p>{angle}</p>
        </div>
      )}
    </div>
  )
}

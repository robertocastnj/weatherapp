import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { formatDate } from '../functions/wheather'
import { replace } from '../functions/adaptions'
import { useData } from '../hooks/useData'

export default function Sidebar({ temp, description, icon, day, city }) {
  const [selectCity, setSelectCity] = useState('')
  const [inputCity, setInputCity] = useState('mexico')
  const [showCities, setShowCities] = useState(false)
  const [error, setError] = useState(null)
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY
  const { setCoordinates, units, isModalOpen, openModal, closeModal } =
    useAppContext()

  const { data, loading } = useData(
    `https://api.openweathermap.org/geo/1.0/direct?q=${inputCity}&limit=5&appid=${apiKey}`
  )

  /* Function to location */
  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.')
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        setCoordinates({ lat: latitude, lon: longitude })
        setError(null)
      },
      (err) => {
        console.error('Error getting location:', err)
        if (err.code === 1) setError('Location permission denied by user.')
        else if (err.code === 2)
          setError('Location information is unavailable.')
        else if (err.code === 3) setError('Location request timed out.')
        else setError('An unknown error occurred while fetching location.')
      }
    )
  }

  return (
    <aside className="bg-[#1E213A] flex flex-col min-h-screen py-10 px-6 sm:min-w-[35%]">
      {isModalOpen ? (
        /* Modal */
        <div className="flex flex-col gap-4 w-full">
          <button
            onClick={closeModal}
            className="flex justify-end cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-7"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>

          <div className="flex justify-between w-full">
            <div className="border-1 border-white text-md p-2 flex flex-row gap-2 w-[60%]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="#595c6e"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>

              <input
                type="text"
                placeholder="search location"
                className="w-full md:text-[0.8rem] focus:outline-none"
                onChange={(e) => setSelectCity(e.target.value)}
              />
            </div>
            <button
              className="bg-[#3c48e9] p-2 font-medium"
              onClick={() => {
                if (!selectCity.trim()) return
                setInputCity(replace(selectCity))
                setShowCities(true)
              }}
            >
              Search
            </button>
          </div>

          {/* Cities */}
          {showCities && (
            <div className="mt-4 p-2">
              {loading && <p>Loading...</p>}
              {!loading && Array.isArray(data) && data.length > 0 ? (
                data.map((city, index) => (
                  <button
                    key={index}
                    className="group p-2 w-full flex justify-between items-center text-start border border-transparent hover:border-gray-400 transition"
                    onClick={() => {
                      setCoordinates({ lat: city.lat, lon: city.lon })
                      closeModal()
                    }}
                  >
                    <span>{`${city.name}, ${city.country}`}</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      height="20"
                      fill="#99a1af"
                      viewBox="0 -960 960 960"
                      className="hidden group-hover:block"
                    >
                      <path d="m304-82-56-57 343-343-343-343 56-57 400 400L304-82Z" />
                    </svg>
                  </button>
                ))
              ) : (
                <p className="text-gray-400 text-sm text-center mt-3">
                  No cities found
                </p>
              )}
            </div>
          )}
        </div>
      ) : (
        /* Information */
        <div className="block">
          <div className="w-full h-min p-2 text-center flex justify-between">
            <button
              onClick={openModal}
              className="bg-gray-600 text-white text-[0.8rem] px-4 py-2 rounded hover:bg-gray-500"
            >
              Search for Places
            </button>

            {/* location button*/}
            <button
              onClick={handleGetLocation}
              className="bg-[#626475] rounded-full p-2 hover:bg-[#7a7c8d]"
              title="Detectar ubicación actual"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 -960 960 960"
                width="20"
                fill="white"
              >
                <path d="M444-22v-82q-139-15-232.5-108T103-444H21v-73h82q15-139 108.5-232.5T444-859v-82h73v82q138 16 231.5 109.5T858-517h82v73h-82q-16 139-109.5 232T517-104v82h-73Zm37-154q126 0 215.5-89T786-481q0-127-89.5-216.5T481-787q-127 0-216.5 89.5T175-481q0 127 89.5 216T481-176Zm0-141q-69 0-116.5-47.5T317-481q0-69 47.5-116.5T481-645q68 0 116 47.5T645-481q0 69-48 116.5T481-317Z" />
              </svg>
            </button>
          </div>

          {/*show error*/}
          {error && (
            <p className="text-red-400 text-sm mt-2 text-center">{error}</p>
          )}

          <div className="flex flex-col items-center mt-8">
            <div className="relative w-full flex justify-center bg-[url('/Cloud-background.png')] bg-cover bg-center after:content-[''] after:absolute after:inset-0 after:bg-[#1E213A]/80 after:z-0">
              <img
                src={`/weather/${icon}.png`}
                alt="Weather Icon"
                className="relative z-10 h-32 object-cover"
              />
            </div>

            <div className="flex flex-col justify-between items-center h-full">
              <p className="text-8xl font-medium mt-20">
                {temp}
                <span className="text-4xl ml-2 text-gray-400 align-bottom">
                  {units === 'imperial' ? '°F' : '°C'}
                </span>
              </p>
              <p className="text-2xl text-gray-400 mt-6">{description}</p>
              <p className="text-gray-400 text-[0.7rem] mt-10 whitespace-pre">{`Today     .      ${formatDate(
                day
              )}`}</p>

              <div className="flex items-center mt-8 text-gray-400 gap-2">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="15"
                    viewBox="0 -960 960 960"
                    fill="#99a1af"
                    width="48"
                  >
                    <path d="M480.089-490Q509-490 529.5-510.589q20.5-20.588 20.5-49.5Q550-589 529.411-609.5q-20.588-20.5-49.5-20.5Q451-630 430.5-609.411q-20.5 20.588-20.5 49.5Q410-531 430.589-510.5q20.588 20.5 49.5 20.5ZM480-159q133-121 196.5-219.5T740-552q0-117.79-75.292-192.895Q589.417-820 480-820t-184.708 75.105Q220-669.79 220-552q0 75 65 173.5T480-159Zm0 79Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Zm0-480Z" />
                  </svg>
                </span>
                <p className="text-[0.7rem]">{city}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}

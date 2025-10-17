import Sidebar from '../components/sidebar'
import UnitSelector from '../components/unit-selector'
import WeatherCard from '../components/weather-card'
import HighlightCard from '../components/highlight-cards'
import { useAppContext } from '../context/AppContext'
import { useData } from '../hooks/useData'
import {
  convertionWeather,
  convertionVelocity,
  convertionDistanceMiles,
  convertionDistanceKm,
} from '../functions/convertion'
import { getFiveDayForecast } from '../functions/wheather'

export default function Home() {
  const { units, coordinates } = useAppContext()
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY

  const url1 = `https://api.openweathermap.org/data/2.5/weather?lat=${coordinates.lat}&lon=${coordinates.lon}&appid=${apiKey}&units=metric`
  const url2 = `https://api.openweathermap.org/data/2.5/forecast?lat=${coordinates.lat}&lon=${coordinates.lon}&appid=${apiKey}&units=metric`

  const {
    data: weatherData,
    loading: weatherLoading,
    error: weatherError,
  } = useData(url1)

  const {
    data: forecastData,
    loading: forecastLoading,
    error: forecastError,
  } = useData(url2)

  if (weatherLoading || forecastLoading)
    return (
      <div className="min-h-screen bg-[#0B0C1E] text-white font-sans">
        <p>Loading...</p>
      </div>
    )
  if (weatherError || forecastError)
    return (
      <div className="min-h-screen bg-[#0B0C1E] text-white font-sans">
        <p className="text-red-500">{weatherError}</p>
      </div>
    )

  const dailyForecast = getFiveDayForecast(forecastData)

  return (
    <div className="min-h-screen bg-[#0B0C1E] text-white sm:overflow-hidden">
      <main className="flex flex-col sm:flex-row sm:h-screen">
        {/* Left Sidebar */}
        <Sidebar
          temp={
            units == 'metric'
              ? Math.floor(weatherData.main.temp)
              : Math.floor(convertionWeather(weatherData.main.temp))
          }
          description={weatherData.weather[0].description}
          icon={weatherData.weather[0].icon}
          day={weatherData.dt}
          city={weatherData.name}
        />

        {/* Right Content */}
        <section className="p-8 sm:flex-1 sm:overflow-y-auto">
          <div className="w-full flex justify-end gap-4 mt-4 mb-8">
            <UnitSelector />
          </div>
          {/* Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-8">
            {dailyForecast.map((fore, index) => (
              <WeatherCard
                key={index}
                day={index == 0 ? 'Tomorrow' : fore.date}
                tempHigh={
                  units == 'metric'
                    ? Math.floor(fore.max)
                    : Math.floor(convertionWeather(fore.max))
                }
                tempLow={
                  units == 'metric'
                    ? Math.floor(fore.min)
                    : Math.floor(convertionWeather(fore.min))
                }
                icon={fore.icon}
              />
            ))}
          </div>

          {/* Highlights */}
          <h2 className="text-2xl font-semibold mb-4">Today's Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <HighlightCard
              title="Wind status"
              value={
                units == 'metric'
                  ? weatherData.wind.speed.toFixed(2)
                  : convertionVelocity(weatherData.wind.speed.toFixed(2))
              }
              unit={units == 'imperial' ? 'mph' : 'ms'}
              direction={weatherData.wind.deg}
            />
            <HighlightCard
              title="Humidity"
              value={weatherData.main.humidity}
              unit="%"
              progress
            />
            <HighlightCard
              title="Visibility"
              value={
                units == 'imperial'
                  ? convertionDistanceMiles(weatherData.visibility).toFixed(2)
                  : convertionDistanceKm(weatherData.visibility).toFixed(2)
              }
              unit={units == 'imperial' ? 'miles' : 'km'}
            />
            <HighlightCard
              title="Air Pressure"
              value={weatherData.main.pressure}
              unit="mb"
            />
          </div>
        </section>
      </main>
    </div>
  )
}

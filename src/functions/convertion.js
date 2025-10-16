export const convertionWeather = (input) => {
  return ((input * 9) / 5 + 32).toFixed(1)
}

export const convertionDistanceKm = (input) => {
  return input / 1000
}

export const convertionDistanceMiles = (input) => {
  return input / 1609
}

export const convertionVelocity = (input) => {
  return ((input * 3600) / 1609).toFixed(2)
}

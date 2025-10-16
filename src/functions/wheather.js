export const formatDate = (input) => {
  const date = new Date(input * 1000)

  return date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    /* hour: '2-digit',
    minute: '2-digit', */
  })
}

export const getFiveDayForecast = (forecastData) => {
  const groupedByDay = {}

  forecastData.list.forEach((ms) => {
    const d = new Date(ms.dt * 1000)
    const key = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`

    if (!groupedByDay[key]) groupedByDay[key] = []
    groupedByDay[key].push(ms)
  })

  const summarizeDays = (groupedByDay) => {
    return Object.entries(groupedByDay).map(([date, entries]) => {
      const maxtemps = entries.map((e) => e.main.temp_max)
      const mintemps = entries.map((e) => e.main.temp_min)

      const min = Math.min(...mintemps)
      const max = Math.max(...maxtemps)

      const middle = entries[Math.floor(entries.length / 2)]
      const { icon, description } = middle.weather[0]
      const dateMs = entries[0].dt

      return {
        date: dateMs,
        min,
        max,
        icon,
        description,
      }
    })
  }
  const forecastSummary = summarizeDays(groupedByDay)

  return forecastSummary.slice(1, 6)
}

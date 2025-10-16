import { useEffect, useState } from 'react'
import axios from 'axios'

export const useData = (url) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await axios.get(url)
        setData(response.data)
      } catch (err) {
        console.log(err)
        setError('Oops, something went wrong')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [url])

  return { data, loading, error }
}

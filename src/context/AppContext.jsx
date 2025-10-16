import { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const AppProvider = ({ children }) => {
  const [units, setUnits] = useState('metric')
  const [coordinates, setCoordinates] = useState({
    lat: 19.4326296,
    lon: -99.1331785,
  })
  const [isModalOpen, setIsModalOpen] = useState(false)

  const toggleUnits = (newUnits) => setUnits(newUnits)
  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

  return (
    <AppContext.Provider
      value={{
        units,
        toggleUnits,
        isModalOpen,
        openModal,
        closeModal,
        coordinates,
        setCoordinates,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => useContext(AppContext)

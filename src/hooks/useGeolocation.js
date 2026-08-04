import { useCallback, useState } from 'react'

export function useGeolocation() {
  const [coordinates, setCoordinates] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const getLocation = useCallback(() => {
    if (!navigator.geolocation) { setError('Geolocation is unavailable in this browser.'); return }
    setLoading(true); setError(null)
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => { setCoordinates({ latitude: coords.latitude, longitude: coords.longitude, accuracy: coords.accuracy }); setLoading(false) },
      (reason) => { setError(reason.message); setLoading(false) },
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }, [])
  return { coordinates, error, loading, getLocation }
}

import { useEffect, useState } from 'react'
import { apiFetch } from '#/lib/api/client'

export function useProtectedImage(url: string | null) {
  const [objectUrl, setObjectUrl] = useState<string | null>(null)

  useEffect(() => {
    if (!url) {
      setObjectUrl(null)
      return
    }

    let currentObjectUrl: string | null = null

    apiFetch(url)
      .then((response) => {
        if (!response.ok) throw new Error('Kunne ikke laste bildet')
        return response.blob()
      })
      .then((blob) => {
        currentObjectUrl = URL.createObjectURL(blob)
        setObjectUrl(currentObjectUrl)
      })
      .catch(() => setObjectUrl(null))

    return () => {
      if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl)
    }
  }, [url])

  return objectUrl
}

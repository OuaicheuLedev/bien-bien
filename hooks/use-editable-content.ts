"use client"

import { useState, useEffect, useCallback } from "react"

export function useEditableContent<T extends Record<string, unknown>>(
  key: string,
  defaultValue: T
): [T, (field: keyof T, value: unknown) => void, () => void] {
  const [content, setContent] = useState<T>(defaultValue)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(key)
      if (saved) {
        try {
          setContent(JSON.parse(saved))
        } catch {
          setContent(defaultValue)
        }
      }
      setIsLoaded(true)
    }
  }, [key, defaultValue])

  useEffect(() => {
    if (isLoaded && typeof window !== "undefined") {
      localStorage.setItem(key, JSON.stringify(content))
    }
  }, [content, key, isLoaded])

  const updateField = useCallback((field: keyof T, value: unknown) => {
    setContent((prev) => ({ ...prev, [field]: value }))
  }, [])

  const reset = useCallback(() => {
    setContent(defaultValue)
    if (typeof window !== "undefined") {
      localStorage.removeItem(key)
    }
  }, [defaultValue, key])

  return [content, updateField, reset]
}

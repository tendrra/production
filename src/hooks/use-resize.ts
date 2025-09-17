"use client"

import { useEffect, useRef } from "react"

export function useAutoResizeTextarea() {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const adjustHeight = () => {
    const textarea = textareaRef.current
    if (!textarea) return

    // Reset height to auto to get the correct scrollHeight
    textarea.style.height = "56px"

    // Set the height to the scrollHeight, but cap it at 200px
    const newHeight = Math.min(textarea.scrollHeight, 200)
    textarea.style.height = `${newHeight}px`
  }

  useEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return

    // Set initial height
    adjustHeight()

    // Add event listeners
    textarea.addEventListener("input", adjustHeight)
    window.addEventListener("resize", adjustHeight)

    // Clean up
    return () => {
      textarea.removeEventListener("input", adjustHeight)
      window.removeEventListener("resize", adjustHeight)
    }
  }, [])

  return { textareaRef, adjustHeight }
}

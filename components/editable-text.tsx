"use client"

import { useState, useRef, useEffect } from "react"

interface EditableTextProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  multiline?: boolean
  style?: React.CSSProperties
}

export function EditableText({
  value,
  onChange,
  placeholder = "Cliquez pour editer...",
  className = "",
  multiline = false,
  style,
}: EditableTextProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [tempValue, setTempValue] = useState(value)
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null)

  useEffect(() => {
    setTempValue(value)
  }, [value])

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const handleSave = () => {
    onChange(tempValue)
    setIsEditing(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !multiline) {
      handleSave()
    }
    if (e.key === "Escape") {
      setTempValue(value)
      setIsEditing(false)
    }
  }

  const displayValue = value || placeholder
  const isPlaceholder = !value

  if (isEditing) {
    const commonProps = {
      ref: inputRef as React.RefObject<HTMLInputElement & HTMLTextAreaElement>,
      value: tempValue,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setTempValue(e.target.value),
      onBlur: handleSave,
      onKeyDown: handleKeyDown,
      className: `bg-[#1a1a1a] border border-[#4A8FE2] text-[#f0f0f0] px-2 py-1 w-full outline-none font-mono ${className}`,
      style: { fontFamily: "'Share Tech Mono', monospace", ...style },
      placeholder,
    }

    if (multiline) {
      return <textarea {...commonProps} rows={4} />
    }

    return <input type="text" {...commonProps} />
  }

  return (
    <div
      onClick={() => setIsEditing(true)}
      className={`cursor-pointer hover:bg-[#1a1a1a] transition-colors px-2 py-1 -mx-2 -my-1 rounded font-mono whitespace-pre-wrap ${
        isPlaceholder ? "text-[#333] italic" : ""
      } ${className}`}
      style={{ fontFamily: "'Share Tech Mono', monospace", ...style }}
      title="Cliquez pour editer"
    >
      {displayValue}
    </div>
  )
}

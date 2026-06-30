import React, { useCallback, useEffect, useRef, useState } from 'react'
import './PasswordGenerator.css'

const PasswordGenerator = () => {
  const [length, setLength] = useState(12)
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSymbols, setIncludeSymbols] = useState(true)
  const [password, setPassword] = useState('')
  const [copied, setCopied] = useState(false)
  const passwordRef = useRef(null)

  const generatePassword = useCallback(() => {
    let charSet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
    if (includeNumbers) charSet += '0123456789'
    if (includeSymbols) charSet += "!@#$%^&*()-_=+[]{}|;:'\",.<>?/`~"

    if (charSet.length === 0) {
      setPassword('')
      return
    }

    let generatedPassword = ''
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charSet.length)
      generatedPassword += charSet[randomIndex]
    }
    setPassword(generatedPassword)
    setCopied(false)
  }, [length, includeNumbers, includeSymbols])

  useEffect(() => {
    generatePassword()
  }, [generatePassword])

  const copyToClipboard = async () => {
    if (!password) return

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(password)
      } else {
        passwordRef.current?.select()
        document.execCommand('copy')
      }
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Unable to copy password:', error)
    }
  }

  return (
    <div className="pg-container">
      <h2 className="pg-title">Password Generator</h2>

      <div className="pg-display-container">
        <input
          type="text"
          className="pg-display"
          readOnly
          value={password}
          ref={passwordRef}
        />
        <button className={`pg-copy-btn ${copied ? 'copied' : ''}`} onClick={copyToClipboard}>
          {copied ? 'copied' : 'copy'}
        </button>
      </div>

      <div className="pg-controls">
        <div className="pg-control-group">
          <label className="pg-length-label">Length: {length}</label>
          <input
            type="range"
            value={length}
            min="6"
            max="32"
            className="pg-slider"
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </div>

        <div className="pg-checkbox-group">
          <label className="pg-checkbox-label">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => setIncludeNumbers(e.target.checked)}
            />
            Numbers
          </label>
          <label className="pg-checkbox-label">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => setIncludeSymbols(e.target.checked)}
            />
            Symbols
          </label>
        </div>

        <button className="pg-generate-btn" onClick={generatePassword}>
          Generate Password
        </button>
      </div>
    </div>
  )
}

export default PasswordGenerator
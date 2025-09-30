import React, { useEffect, useState } from 'react'

const ThemeToggle = () => {
  // 'system' | 'light' | 'dark'
  const [mode, setMode] = useState(() => localStorage.getItem('theme') || 'system')

  useEffect(() => {
    if (mode === 'system') {
      document.documentElement.removeAttribute('data-theme')
      localStorage.removeItem('theme')
    } else {
      document.documentElement.setAttribute('data-theme', mode)
      localStorage.setItem('theme', mode)
    }
  }, [mode])

  const cycle = () => {
    setMode(m => (m === 'system' ? 'light' : m === 'light' ? 'dark' : 'system'))
  }

  const label = mode === 'system' ? 'Auto' : mode === 'light' ? 'Light' : 'Dark'
  const icon = mode === 'light' ? '☀️' : mode === 'dark' ? '🌙' : '⚙️'

  return (
    <div className="theme-toggle" aria-hidden={false}>
      <button onClick={cycle} title="Toggle theme">
        <span style={{marginRight:6}}>{icon}</span>
        <span style={{fontSize:12}}>{label}</span>
      </button>
    </div>
  )
}

export default ThemeToggle
'use client'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export default function ThemeToggle(){ 
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(()=> setMounted(true), [])
  if(!mounted) return null
  const isDark = resolvedTheme === 'dark'
  return (
    <button onClick={()=> setTheme(isDark? 'light':'dark')} className="px-3 py-2 rounded-xl border border-black/10 dark:border-white/10 bg-white/5 dark:bg-white/5">
      {isDark? '☀️ روشن' : '🌙 تاریک'}
    </button>
  )
}

'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function HighlightClient() {
  const pathname = usePathname()

  useEffect(() => {
    const highlight = () => {
      // @ts-ignore
      const Prism = (window as any).Prism
      if (Prism?.highlightAll) Prism.highlightAll()
    }
    highlight()
    const id = setTimeout(highlight, 0)
    return () => clearTimeout(id)
  }, [pathname])

  return null
}



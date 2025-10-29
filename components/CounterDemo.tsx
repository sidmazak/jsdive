'use client'

import { useState } from 'react'

export default function CounterDemo() {
  const [count, setCount] = useState(0)
  return (
    <button onClick={() => setCount(c => c + 1)} className="rounded-md border border-white/10 px-3 py-1 text-sm hover:bg-white/10">
      Count: {count}
    </button>
  )
}



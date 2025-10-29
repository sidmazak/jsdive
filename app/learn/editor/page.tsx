'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

const DEFAULT_CODE = `// Write JavaScript here
// Example: map + fetch
const res = await fetch('https://api.github.com/repos/vercel/next.js')
const repo = await res.json()
console.log('Stars:', repo.stargazers_count)

const nums = [1,2,3]
const doubled = nums.map(n => n * 2)
console.log('Doubled:', doubled)
`;

export default function LiveEditorPage() {
  const [code, setCode] = useState(DEFAULT_CODE)
  const [logs, setLogs] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const codeRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    // @ts-ignore
    const Prism = (window as any).Prism
    if (Prism && codeRef.current) Prism.highlightElement(codeRef.current)
  }, [code])

  async function run() {
    setLogs([])
    setError(null)
    const captured: string[] = []
    const proxyConsole = {
      log: (...args: unknown[]) => captured.push(args.map(String).join(' ')),
      error: (...args: unknown[]) => captured.push('[error] ' + args.map(String).join(' ')),
      warn: (...args: unknown[]) => captured.push('[warn] ' + args.map(String).join(' ')),
    }
    try {
      // eslint-disable-next-line no-new-func
      const fn = new Function('console', 'fetch', `return (async () => {\n${code}\n})()`)
      await fn(proxyConsole, fetch)
    } catch (e: any) {
      setError(String(e?.message ?? e))
    }
    setLogs(captured)
  }

  return (
    <section>
      <h2>Live JS Editor & Console</h2>
      <p>Type JavaScript, run it in an async sandbox, and view console output. Uses Prism for syntax highlighting.</p>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-semibold">Editor</label>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="h-64 w-full rounded-md border border-white/10 bg-black/60 p-3 font-mono text-sm outline-none focus:ring-2 focus:ring-white/20"
            spellCheck={false}
          />
          <button onClick={run} className="rounded-md border border-white/10 px-3 py-1 text-sm hover:bg-white/10">Run ▶</button>
        </div>

        <div className="space-y-2 min-w-0">
          <label className="text-sm font-semibold">Preview (highlighted)</label>
          <pre className="rounded-md border border-white/10 bg-black/70 p-4 overflow-auto">
            <code ref={codeRef as any} className="language-js">{code}</code>
          </pre>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-semibold">Console Output</label>
          <div className="h-48 overflow-auto rounded-md border border-white/10 bg-black/70 p-3 text-sm">
            {logs.length === 0 ? <p className="text-zinc-400">No output yet.</p> : logs.map((l, i) => <div key={i}>{l}</div>)}
            {error ? <div className="text-red-400">Error: {error}</div> : null}
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold">Notes</label>
          <ul className="list-disc pl-5 text-sm text-zinc-300">
            <li>The code runs inside an async function; you can use <code>await</code>.</li>
            <li><code>console.log</code> is captured and printed above.</li>
            <li>Network calls are allowed via <code>fetch</code>.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}



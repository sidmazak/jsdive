import CounterDemo from '@/components/CounterDemo';

export default function ReactFundamentals() {
  return (
    <section>
      <h2>React Fundamentals</h2>
      <p>Core concepts of React used in this app: components, props, state, events, and composition.</p>

      <h3>Components & Props</h3>
      <pre><code className="language-tsx">{`type GreetingProps = { name: string }
function Greeting({ name }: GreetingProps) {
  return <h4>Hello, {name}</h4>
}
export default function Page() {
  return <Greeting name="Ada" />
}
`}</code></pre>

      <h3>State & Events</h3>
      <pre><code className="language-tsx">{`'use client'
import { useState } from 'react'
export default function Counter() {
  const [count, setCount] = useState(0)
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Count: {count}
    </button>
  )
}
`}</code></pre>
      <h4>Output</h4>
      <CounterDemo />

      <h3>Server vs Client Components</h3>
      <ul>
        <li>Server Components (default) are ideal for data fetching and reduce client JS.</li>
        <li>Client Components (with <code>'use client'</code>) are needed for interactivity.</li>
        <li>Compose them: fetch on server, pass data to small client components.</li>
      </ul>

      <p><strong>Next:</strong> See Suspense and Actions pages for React 19 features and server interaction patterns.</p>
    </section>
  );
}



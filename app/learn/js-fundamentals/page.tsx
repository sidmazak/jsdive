export default function JsFundamentals() {
  // Compute some outputs to show beneath the examples
  const pi = 3.14159;
  const counter = 1;
  const list = [1, 2, 3];
  function add(a: number, b: number) { return a + b; }
  const multiply = (a: number, b: number) => a * b;
  function makeAdder(x: number) { return (y: number) => x + y; }
  const add10 = makeAdder(10);

  return (
    <section>
      <h2>JavaScript Fundamentals</h2>
      <p>This page covers the core building blocks of modern JavaScript: variables, types, operators, control flow, functions, scopes, and modules.</p>

      <h3>Variables and Types</h3>
      <pre><code className="language-js">{`// Prefer const; use let for reassignments
const pi = 3.14159
let counter = 0
counter += 1

// Primitive types
const s = 'text'           // string
const n = 42               // number (int/float unified)
const b = true             // boolean
const u = undefined
const z = null
const sym = Symbol('id')

// Objects and arrays
const user = { id: 1, name: 'Ada' }
const list = [1, 2, 3]
`}</code></pre>

      <h3>Operators and Control Flow</h3>
      <pre><code className="language-js">{`// Equality
1 === '1'  // false (strict), avoid ==

// Nullish coalescing and optional chaining
const title = user.profile?.title ?? 'Anonymous'

// Control flow
for (const n of list) {
  if (n % 2 === 0) console.log('even', n)
}
`}</code></pre>

      <h3>Functions and Scope</h3>
      <pre><code className="language-js">{`// Function declarations vs arrow functions
function add(a, b) { return a + b }
const multiply = (a, b) => a * b

// Closures capture variables from outer scope
function makeAdder(x) {
  return (y) => x + y
}
const add10 = makeAdder(10)
add10(5) // 15
`}</code></pre>
      <h4>Output</h4>
      <ul>
        <li>add(2, 3) = {add(2, 3)}</li>
        <li>multiply(4, 5) = {multiply(4, 5)}</li>
        <li>add10(5) = {add10(5)}</li>
        <li>Even numbers from [1,2,3] = {list.filter(n => n % 2 === 0).join(', ') || 'none'}</li>
      </ul>

      <h3>Modules</h3>
      <pre><code className="language-js">{`// Named export
export function sum(a, b) { return a + b }
// Default export
export default function sub(a, b) { return a - b }
// Importing
import sub, { sum } from './math.js'
`}</code></pre>

      <p><strong>Next:</strong> Explore arrays, objects, syntax & promises pages for practical usage on real API data.</p>
    </section>
  );
}



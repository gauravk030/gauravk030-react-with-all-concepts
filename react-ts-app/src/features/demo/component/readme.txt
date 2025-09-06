
🧩 1. props in React TS
✅ What are props?
Short for “properties”

Passed from parent component to child component

Read-only – can’t be changed inside the child component

Useful for passing data, functions, or settings between components

🛠️ Example (React + TypeScript):
tsx
Copy
Edit
// Hello.tsx
type HelloProps = {
  name: string;
  age?: number; // optional prop
};

const Hello: React.FC<HelloProps> = ({ name, age }) => {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      {age && <p>You are {age} years old.</p>}
    </div>
  );
};

export default Hello;
tsx
Copy
Edit
// App.tsx
import Hello from './Hello';

function App() {
  return (
    <div>
      <Hello name="Gaurav" age={25} />
    </div>
  );
}
🧠 Key Points about props
Feature	Value
Direction	Parent ➡️ Child
Editable?	❌ No – read-only in child
Typing	Use type or interface
Purpose	Share data/functions between components

🧪 2. state in React TS
✅ What is state?
Internal data managed by the component itself

Can be updated using useState

Changing state triggers a re-render

🛠️ Example:
tsx
Copy
Edit
import React, { useState } from 'react';

const Counter: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>
    </div>
  );
};

export default Counter;
🧠 Key Points about state
Feature	Value
Direction	Local to the component
Editable?	✅ Yes – use useState or useReducer
Typing	Required inside useState<T>()
Purpose	Track and update dynamic values like UI input, counters, etc.

🧩 Props vs State — Quick Comparison
Feature	props	state
Scope	Passed from parent	Local to the component
Mutability	Immutable (read-only)	Mutable (use setState to update)
Usage	Configure component	Track internal changes
Typing	type/interface for props	useState<Type>() for state

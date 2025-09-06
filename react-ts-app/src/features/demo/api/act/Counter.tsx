import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  async function incrementAsync() {
    // simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    setCount(c => c + 1);
  }

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={incrementAsync}>Increment</button>
    </div>
  );
}

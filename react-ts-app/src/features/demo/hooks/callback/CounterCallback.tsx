import React, { useState, useCallback } from 'react';
/**
 *  useCallback is a React Hook used to memoize a function, meaning it prevents a function from being
 *  re-created unless its dependencies change. This is useful for performance optimization, especially 
 *  when passing functions to child components.
 *  
 *  React Compiler automatically memoizes values and functions, reducing the need for manual useCallback calls.
 *  You can use the compiler to handle memoization automatically
 */

type ButtonProps = {
  onClick: () => void;
};

const IncrementButton = React.memo(({ onClick }: ButtonProps) => {
  console.log('Button rendered');
  return <button onClick={onClick}>Increment</button>;
});

export default function CounterCallback() {
  const [count, setCount] = useState(0);
  const [dummy, setDummy] = useState(false);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <>
      <p>Count: {count}</p>
      <IncrementButton onClick={increment} />
      <button onClick={() => setDummy(!dummy)}>Toggle Dummy State</button>
    </>
  );
}
import React, { useState, useCallback } from 'react';

/**
 *  Even though ChildComponent is wrapped with React.memo (which prevents re-renders if props haven't changed),
 *  the increment function in ParentComponent is re-created on every render of ParentComponent. 
 *  
 *  In JavaScript, a new function declaration, even with the same code, results in a new reference in memory.
 *  Because the onClick prop in ChildComponent receives a new reference to increment on every parent 
 *  re-render, React.memo perceives a change in props and triggers an unnecessary re-render of ChildComponent, 
 *  even if count (and therefore the actual behavior of handleClick) hasn't changed. This can lead to 
 *  performance inefficiencies, especially in complex applications with many nested components.
 */
type ButtonProps = {
  onClick: () => void;
};

const IncrementButton = ({ onClick }: ButtonProps) => {
  console.log('Button rendered');
  return <button onClick={onClick}>Increment</button>;
};

export default React.memo(function WithoutCallback() {
  const [count, setCount] = useState(0);
  const [dummy, setDummy] = useState(false);

  const increment =() => {
    setCount((prev) => prev + 1);
  };

  return (
    <>
      <p>Count: {count}</p>
      <IncrementButton onClick={increment} />
      <button onClick={() => setDummy(!dummy)}>Toggle Dummy State</button>
    </>
  );
});
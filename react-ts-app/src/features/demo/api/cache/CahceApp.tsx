import { cache } from "react";

function slowFibonacci(n: number): number {
  if (n <= 1) return n;
  return slowFibonacci(n - 1) + slowFibonacci(n - 2);
}

const cachedFib = cache(slowFibonacci);

export default function CacheApp() {
  const num = 40;
  const result = cachedFib(num); // expensive, but cached
  return <p>Fibonacci({num}) = {result}</p>;
}
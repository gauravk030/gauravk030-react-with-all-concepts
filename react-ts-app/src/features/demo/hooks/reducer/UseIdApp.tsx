import React, { useId } from "react";

export default function UseIdApp() {
  const id = useId();

  return (
    <div>
      <label htmlFor={id}>Email:</label>
      <input id={id} type="email" name="email" />
    </div>
  );
}

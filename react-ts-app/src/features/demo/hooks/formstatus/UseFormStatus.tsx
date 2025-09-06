import React, { useRef } from "react";

// Example async submit function
async function submitForm(formData: FormData): Promise<void> {
  // Simulate network request
  await new Promise((resolve) => setTimeout(resolve, 1000));
  console.log("Submitted:", formData.get("username"));
}

// Example child form component
function UsernameForm() {
  return (
    <div>
      <label htmlFor="username">Username: </label>
      <input id="username" name="username" type="text" required />
      <button type="submit">Submit</button>
    </div>
  );
}

export default function UseFormStatus() {
  const ref = useRef<HTMLFormElement | null>(null);

  return (
    <form
      ref={ref}
      action={async (formData: FormData) => {
        await submitForm(formData);
        ref.current?.reset(); // safely reset form
      }}
    >
      <UsernameForm />
    </form>
  );
}

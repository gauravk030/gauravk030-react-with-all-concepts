import { Form, redirect, useActionData } from "react-router-dom";
import { loginUser } from "../../../../services/Auth";

export async function loginAction({ request }: { request: Request }) {
  const formData = await request.formData();
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  const user = loginUser(username, password);
  if (!user) {
    return { error: "Invalid credentials" };
  }

  // Redirect to dashboard or admin page based on role
  if (user.role === "admin") return redirect("/admin");
  return redirect("/"); // regular user goes to dashboard
}

export default function Login() {
  const data = useActionData() as { error?: string };

  return (
    <div>
      <h2>Login</h2>
      {data?.error && <p style={{ color: "red" }}>{data.error}</p>}
      <Form method="post" action="">
        <input name="username" placeholder="Username" required />
        <input name="password" type="password" placeholder="Password" required />
        <button type="submit">Login</button>
      </Form>
    </div>
  );
}

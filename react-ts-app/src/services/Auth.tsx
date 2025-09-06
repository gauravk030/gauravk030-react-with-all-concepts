type User = { username: string; role: "user" | "admin" };

let currentUser: User | null = null;

export function login(username: string, role: "user" | "admin") {
  currentUser = { username, role };
  localStorage.setItem("user", JSON.stringify(currentUser));
}

export function logout() {
  currentUser = null;
  localStorage.removeItem("user");
}

export function getUser(): User | null {
  if (!currentUser) {
    const saved = localStorage.getItem("user");
    if (saved) {
      currentUser = JSON.parse(saved);
    }
  }
  return currentUser;
}

// Log in a user and save to localStorage
export function loginUser(username: string, password: string): User | null {
  // Simple mock authentication
  if (username === "admin" && password === "123") {
    const user: User = { username, role: "admin" };
    localStorage.setItem("user", JSON.stringify(user));
    return user;
  }

  if (username === "user" && password === "123") {
    const user: User = { username, role: "user" };
    localStorage.setItem("user", JSON.stringify(user));
    return user;
  }

  return null; // invalid credentials
}

// Log out the user
export function logoutUser() {
  localStorage.removeItem("user");
}

export async function formAction({ request }: { request: Request }) {
  const formData = await request.formData();
  const name = formData.get("name");
  // do something with the data
  console.log("Form submitted:", name);
  return null; // or redirect("/somewhere") if needed
}
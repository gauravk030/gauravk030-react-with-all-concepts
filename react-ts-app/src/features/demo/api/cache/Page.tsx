import { cache } from "react";

const getUser = cache(async (id: string) => {
  console.log("Fetching user...", id); // runs only once per id
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  return res.json();
});

export default async function Page() {
  const user = await getUser("1");
  return <pre>{JSON.stringify(user, null, 2)}</pre>;
}

import { useRouteError } from "react-router-dom";

export default function Error() {
  const error: any = useRouteError();
  return (
    <div className="p-6 text-red-600">
      <h1>Oops!</h1>
      <p>{error.statusText || error.message}</p>
    </div>
  );
}

import React from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  redirect,
} from "react-router-dom";
import App from "./App";
import { formAction, getUser } from "./services/Auth";
import Dashboard from "./features/demo/component/pages/Dashboard";
import Admin from "./features/demo/component/pages/Admin";
import Error from "./features/demo/component/pages/Error";
import Login, { loginAction }  from "./features/demo/component/pages/Login";
import FormExample from "./features/demo/component/Form/FormExample";

// auth check
const requireAuth = async () => {
  const user = getUser();
  if (!user) throw redirect("/login");
  return user;
};

const requireAdmin = async () => {
  const user = await requireAuth();
  if (user.role !== "admin") throw redirect("/");
  return user;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Dashboard />,
        loader: requireAuth,
      },
      {
        path: "admin",
        element: <Admin />,
        loader: requireAdmin,
      },
    ],
  },
  {
    path: "login",
    element: <Login />,
     action: loginAction
  },
  {
    path: "form",
    element: <FormExample />,
    loader: requireAuth,
    action: formAction,
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Users from "./pages/Users";

const PrivateRoute = ({ children }: { children: JSX.Element }) => {
  const token = localStorage.getItem("access_token");
  return token ? children : <Navigate to="/login" />;
};

export const router = createBrowserRouter([
  { path: "/login", element: <Login /> },
  {
    path: "/users",
    element: (
      <PrivateRoute>
        <Users />
      </PrivateRoute>
    ),
  },
  { path: "*", element: <Navigate to="/login" /> },
]);

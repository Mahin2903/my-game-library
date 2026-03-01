import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "./assets/component/Root/Root.jsx";
import Home from "./assets/component/Homelayout/Home.jsx";
import Library from "./assets/component/Library/Library.jsx";
import AllGames from "./assets/component/Library/AllGames.jsx";
import GameDetails from "./assets/component/Library/GameDetails/GameDetails.jsx";
import AuthProvider from "./provider/AuthProvider.jsx";
import Register from "./assets/component/Register/Register.jsx";
import Login from "./assets/component/Login/Login.jsx";
import PrivateRoute from "./provider/PrivateRoute.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "library",
        Component: Library,
        loader: () => fetch("/Games.json"),
      },
      {
        path: "games",
        Component: AllGames,
        loader: () => fetch("/Games.json"),
      },
      {
        path: "register",
        Component: Register,
      },
      {
        path: "login",
        Component: Login,
      },
    ],
  },
  {
    path: "/gameDetails/:id",
    element: (
      <PrivateRoute>
        <GameDetails></GameDetails>
      </PrivateRoute>
    ),
    loader: () => fetch("/GameDetails.json"),
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
);

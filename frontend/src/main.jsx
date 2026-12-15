import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { createBrowserRouter, RouterProvider } from "react-router"
import Home from "./pages/Home.jsx"
import Schedule from "./pages/Schedule.jsx"
import "./styles/global.css"

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/schedule", element: <Schedule /> },
])

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)

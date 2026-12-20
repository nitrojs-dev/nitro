import "@vitejs/plugin-react/preamble";
import { hydrateRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { routes } from "./routes";
import "./style.css";

const router = createBrowserRouter(routes);

hydrateRoot(document, <RouterProvider router={router} />);

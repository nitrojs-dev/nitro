import HomePage from "./app/+route.js";
import RootLayout from "./app/+layout.js";

export const routes = [
  {
    path: "/",
    Component: RootLayout,
    children: [{ index: true, Component: HomePage }],
  },
];

import type { RouteObject } from "react-router";
import HomePage from "./app/+route";
import RootLayout from "./app/+layout";

export const routes: RouteObject[] = [
  {
    path: "/",
    Component: RootLayout,
    children: [{ index: true, Component: HomePage }],
  },
];

import { createElement as h } from "react";
import { Outlet } from "react-router";

export default function RootLayout() {
  return h(
    "html",
    { lang: "en" },
    h(
      "head",
      null,
      h("meta", { charSet: "UTF-8" }),
      h("meta", { name: "viewport", content: "width=device-width, initial-scale=1.0" }),
      h("meta", { name: "theme-color", content: "#f5f2eb" }),
      h("link", { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }),
      h("link", { rel: "stylesheet", href: "/src/style.css" }),
      h("title", null, "Fieldnotes — a tiny task board"),
    ),
    h("body", null, h("div", { id: "root" }, h(Outlet))),
  );
}

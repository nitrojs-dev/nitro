import { renderToReadableStream } from "react-dom/server";
import { NitroServer, createNitroHandler } from "nitro-js/router";
import { routes } from "./routes.js";

const handleRequest = createNitroHandler(routes);

export default async function handler(request) {
  const context = await handleRequest(request);
  const stream = await renderToReadableStream(
    <NitroServer context={context} manualRoutes={routes} />,
    {
      bootstrapModules: ["/src/entry.client.jsx"],
    },
  );
  await stream.allReady;

  return new Response(stream, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}

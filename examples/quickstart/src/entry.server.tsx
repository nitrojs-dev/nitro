import { renderToReadableStream } from "react-dom/server";
import { NitroServer, createNitroHandler } from "nitro-js/router";
import { routes } from "./routes";

const handleRequest = createNitroHandler(routes);

export default async function handler(request: Request): Promise<Response> {
  const context = await handleRequest(request);
  if (context instanceof Response) {
    return context;
  }

  const stream = await renderToReadableStream(
    <NitroServer context={context} manualRoutes={routes} />,
    {
      bootstrapModules: ["/src/entry.client.tsx"],
    },
  );
  await stream.allReady;

  return new Response(stream, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}

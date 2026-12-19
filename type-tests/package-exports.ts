import { defer } from "nitro-tsx/batching";
import { createQueryClient, useQueryClient } from "nitro-tsx/query";
import { createNitroHandler, NitroBrowser } from "nitro-tsx/router";
import { useSignal, type Signal } from "nitro-tsx/state";
import { nitro, type NitroOptions } from "nitro-tsx/vite";
import { createQueryClient as createRootQueryClient, useSignal as useRootSignal } from "nitro-tsx";

const signal: Signal<number> = useSignal(0);
const client = createQueryClient();
const queryClientHook: typeof useQueryClient = useQueryClient;
const routerComponent: typeof NitroBrowser = NitroBrowser;
const requestHandler: ReturnType<typeof createNitroHandler> = createNitroHandler();
const pluginFactory: typeof nitro = nitro;
const pluginOptions: NitroOptions = { ssr: true };
const deferred: typeof defer = defer;
const rootClient = createRootQueryClient();
const rootSignal = useRootSignal("root");

void [
  signal,
  client,
  queryClientHook,
  routerComponent,
  requestHandler,
  pluginFactory,
  pluginOptions,
  deferred,
  rootClient,
  rootSignal,
];

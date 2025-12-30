import type { Config, Context } from "@netlify/edge-functions";

export default async (_request: Request, context: Context) => {
  if (context.params.shouldFail !== "false") {
    console.debug("[onError=/next.svg] Simulating failure");
    throw new Error("Intentional failure");
  }
  console.debug("[onError=/next.svg] Simulating success");
  return new Response("Success!");
};

export const config: Config = {
  path: "/with-onerror-path-static/:shouldFail",
  onError: "/next.svg",
};

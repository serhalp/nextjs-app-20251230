import type { Config, Context } from "@netlify/edge-functions";

export default async (_request: Request, context: Context) => {
  const shouldFail = context.url.searchParams.get("shouldFail");
  if (shouldFail === "static") {
    console.debug("[path=* onError=/next.svg] Simulating failure");
    throw new Error("Intentional failure");
  }
};

export const config: Config = {
  path: "/*",
  onError: "/next.svg",
};

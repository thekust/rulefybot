import { Hono } from "hono";
import { serve } from "@hono/node-server";
import env from "@rulefy/config";

const app = new Hono();
app.get("/", (c) => c.text("Hello Hono!")); 

export function startServer() {
  const server = serve({
    fetch: app.fetch,
    port: env.SERVER_PORT,
    hostname: env.HOSTNAME
  });

  console.log(`Server running on http://${env.HOSTNAME}:${env.SERVER_PORT}`);

  return server
}

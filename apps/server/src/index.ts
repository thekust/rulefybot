import { startServer } from "./app";
import { startBot } from "./bot";

export function main() {
  console.log("Starting server...");
  const server = startServer();

  console.log("Starting bot...");
  startBot()
}

main();

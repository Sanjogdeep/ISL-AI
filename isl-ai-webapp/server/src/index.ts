import dotenv from "dotenv";
import path from "path";

// Load the .env file from the project root folder
dotenv.config({ path: path.resolve(process.cwd(), "../.env") });

import app from "./app.js";
import { logger } from "./logger.js";
import fs from "fs";

const PORT = process.env.PORT ?? "3001";
const port = Number(PORT);

// In production: also serve the built React client
const clientDist = path.resolve(process.cwd(), "../client/dist");
if (fs.existsSync(clientDist)) {
  const { default: express } = await import("express");
  app.use(express.static(clientDist));
  app.get("*", (_req, res) => {
    res.sendFile(path.resolve(clientDist, "index.html"));
  });
  logger.info("Serving built client from client/dist");
}

app.listen(port, () => {
  logger.info({ port }, `Server running → http://localhost:${port}`);
});

import app from "./app";
import { config } from "./config";
import { prisma } from "./prisma";

const port = config.port;

async function start() {
  try {
    await prisma.$connect();
    console.log("Connected to database");

    app.listen(port, () => {
      console.log(`Backend running on http://localhost:${port}`);
    });
  } catch (err) {
    console.error("Failed to start server", err);
    process.exit(1);
  }
}

start();

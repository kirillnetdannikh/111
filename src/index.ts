import "dotenv/config";
import { VibecodeApiError, VibecodeClient } from "./client.js";

async function main() {
  const apiKey = process.env.VIBECODE_API_KEY;
  if (!apiKey) {
    console.error("Missing VIBECODE_API_KEY environment variable. Copy .env.example to .env and fill it in.");
    process.exit(1);
  }

  const client = new VibecodeClient({
    apiKey,
    baseUrl: process.env.VIBECODE_BASE_URL,
  });

  try {
    const me = await client.getMe();
    console.log("Authenticated VibeCode account:", me);
  } catch (error) {
    if (error instanceof VibecodeApiError) {
      console.error(`VibeCode API error (${error.status}):`, error.body);
    } else {
      console.error("Unexpected error:", error);
    }
    process.exit(1);
  }
}

main();

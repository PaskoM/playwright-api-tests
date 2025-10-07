import { defineConfig } from "@playwright/test";
import * as dotenv from "dotenv";
dotenv.config();

export default defineConfig({
  testDir: "./src/tests",
  use: {
    baseURL: process.env.BASE_URL,
    extraHTTPHeaders: { "Content-Type": "application/json" },
  },
  reporter: [["html", { outputFolder: "report" }], ["list"]],
});

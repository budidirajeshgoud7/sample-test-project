import { defineConfig } from "@playwright/test";

export default defineConfig({
  reporter: [
    ["html", { open: "on" }],
    ["junit", { outputFile: "test-results/e2e-junit-results.xml" }],
  ],
  use: {
    headless: false,
    isMobile: true,
    // storageState: "storageState.json",

    trace: "on",
  },
  retries: 0,
});

import { defineConfig } from "@playwright/test";

export default defineConfig({
  reporter: [["html", { open: "on" }]],
  use: {
    headless: false,
    isMobile: true,
    // storageState: "storageState.json",

    trace: "on",
  },
  retries: 0,
});

import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  // Pure logic runs in Node; hook and component tests opt into jsdom with a
  // `// @vitest-environment jsdom` comment at the top of the file.
  test: { environment: "node", include: ["src/**/*.test.{ts,tsx}"] },
});

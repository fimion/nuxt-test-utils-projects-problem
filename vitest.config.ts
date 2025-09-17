import { defineConfig } from "vitest/config";

export default defineConfig({
  test:{
    // Pull in all configurations from `vitest-project` files
    projects: ["./*.vitest-project.[jt]s"]
  }
})

import {defineVitestProject} from "@nuxt/test-utils/config";


// Let's pretend this configuration has a setup file to mock APIs for unit tests.
export default defineVitestProject({
  test:{
    name: {
      label: "Unit",
      color: "blue"
    },
    environment: "nuxt",
    include:["./**/*.unit.[jt]s"]
  }
})

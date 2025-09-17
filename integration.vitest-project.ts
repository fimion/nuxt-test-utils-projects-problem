import {defineVitestProject} from "@nuxt/test-utils/config";


// This configuration will not mock APIs
export default defineVitestProject({
  test:{
    name: {
      label: "Integration",
      color: "yellow"
    },
    environment: "nuxt",
    include:["./**/*.integration.[jt]s"]
  }
})

import HelloWorld from "~/components/HelloWorld.vue";
import {test, expect} from "vitest";
import {mountSuspended} from "@nuxt/test-utils/runtime";

test("HelloWorld component", async () => {
  const component = await mountSuspended(HelloWorld);
  expect(component.text()).toBe("Hello World");
})

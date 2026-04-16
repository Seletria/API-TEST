import { test, expect } from "@playwright/test";

test("Test Get API", async ({ request }) => {
  const resp = await request.get("https://jsonplaceholder.typicode.com/posts/1");
  const respBody = await resp.body();
  const respHeaders = resp.headers();
  const respJson = await resp.json();
  const respStatus = resp.status();
  const restStatusText = resp.statusText();
  const responseHeadersArray = resp.headersArray();

  console.log(respJson)
  expect(respStatus).toBe(200);
  expect(restStatusText).toBe("OK");
  expect(respJson).toHaveProperty("userId", 1);
}); 
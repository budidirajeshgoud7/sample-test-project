import { test, expect } from "@playwright/test";

test.skip(browserName == "chromium", async ({ request }) => {
  const res = await request.get("https://reqres.in/api/users");

  const jsonData = await res.json();

  console.log("jsonData", jsonData);
});

test("login api testing", async ({ request }) => {
  const res = await request.post("https://reqres.in/api/login", {
    data: JSON.stringify({
      email: "eve.holt@reqres.in",
      password: "cityslicka",
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  const jsonData = await res.json();

  console.log("login", jsonData);
});

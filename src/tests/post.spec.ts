import { test, expect } from "@playwright/test";

test("POST create user", async ({ request }) => {
  const url = "https://68e413af8e116898997aedad.mockapi.io/users";

  const payload = {
    name: "Anna",
    email: `anna.${Date.now()}@test.com`,
    age: 28,
  };

  const res = await request.post(url, { data: payload });
  expect(res.status()).toBe(201); // 201 = Created

  const created = await res.json();

  expect(created.id).toBeTruthy();
  expect(created.name).toBe(payload.name);
  expect(created.email).toContain("@test.com");
});

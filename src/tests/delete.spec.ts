import { test, expect } from "@playwright/test";

test("DELETE removes a user", async ({ request }) => {
  const base = "https://68e413af8e116898997aedad.mockapi.io/users";

  const create = await request.post(base, {
    data: { name: "ToDelete", email: `del.${Date.now()}@test.com`, age: 22 },
  });
  expect(create.status()).toBe(201);
  const user = await create.json();

  const del = await request.delete(`${base}/${user.id}`);
  expect([200, 204]).toContain(del.status());

  //404 - NOT FOUND
  //410 - GONE
  const check = await request.get(`${base}/${user.id}`);
  expect([404, 410]).toContain(check.status());
});

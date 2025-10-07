import { test, expect } from "@playwright/test";

test("PATCH updates only the specified field", async ({ request }) => {
  const base = "https://68e413af8e116898997aedad.mockapi.io/users";

  const create = await request.post(base, {
    data: { name: "John", email: `john.${Date.now()}@test.com`, age: 40 },
  });
  expect(create.status()).toBe(201);
  const created = await create.json();

  const patch = await request.patch(`${base}/${created.id}`, {
    data: { name: "John Doe" },
  });
  expect(patch.status()).toBe(200);

  const updated = await patch.json();
  expect(updated.name).toBe("John Doe");
  expect(updated.email).toBe(created.email);
  expect(updated.age).toBe(40);
});

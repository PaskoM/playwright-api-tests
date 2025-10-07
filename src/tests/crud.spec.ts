import { test, expect } from "@playwright/test";

test("Full user lifecycle (create, verify, update, delete)", async ({
  request,
}) => {
  const base = "https://68e413af8e116898997aedad.mockapi.io/users";

  const create = await request.post(base, {
    data: { name: "TempUser", email: `temp.${Date.now()}@mail.com`, age: 25 },
  });
  expect(create.status()).toBe(201);
  const user = await create.json();

  const get = await request.get(`${base}/${user.id}`);
  expect(get.status()).toBe(200);

  const patch = await request.patch(`${base}/${user.id}`, {
    data: { age: 30 },
  });
  expect(patch.status()).toBe(200);
  const updated = await patch.json();
  expect(updated.age).toBe(30);

  const del = await request.delete(`${base}/${user.id}`);
  expect([200, 204]).toContain(del.status());

  const confirmDeleted = await request.get(`${base}/${user.id}`);
  expect([404, 410]).toContain(confirmDeleted.status());
});

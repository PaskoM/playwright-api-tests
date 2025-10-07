import { test, expect } from "@playwright/test";

const base = "https://68e413af8e116898997aedad.mockapi.io/users";

test.skip(
  "POST fails when 'name' is missing",
  {
    annotation: {
      type: "invalid",
      description:
        "MockAPI.io does not enforce required field validation, so this test is skipped as an example.",
    },
  },
  async ({ request }) => {
    const res = await request.post(base, {
      data: { email: "missing.name@test.com", age: 22 },
    });
    expect([400, 422]).toContain(res.status());
  }
);

test.skip(
  "POST fails when 'age' is a string instead of number",
  {
    annotation: {
      type: "invalid",
      description:
        "MockAPI.io does not enforce required field validation, so this test is skipped as an example.",
    },
  },
  async ({ request }) => {
    const res = await request.post(base, {
      data: { name: "Invalid Age", email: "badage@test.com", age: "abc" },
    });
    expect([400, 422]).toContain(res.status());
  }
);

test("GET invalid endpoint returns 404", async ({ request }) => {
  const res = await request.get(`${base}-wrong`);
  expect(res.status()).toBe(404);
});

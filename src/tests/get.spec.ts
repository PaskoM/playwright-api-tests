import { test, expect } from "@playwright/test";

const base = "https://68e413af8e116898997aedad.mockapi.io/users";

test("GET users list returns valid data", async ({ request }) => {
  const res = await request.get(base);

  expect(res.status()).toBe(200);

  const data = await res.json();

  expect(Array.isArray(data)).toBeTruthy();

  if (data.length > 0) {
    for (const user of data) {
      expect(user).toHaveProperty("id");
      expect(user).toHaveProperty("name");
      expect(user).toHaveProperty("email");
      expect(user).toHaveProperty("age");

      expect(typeof user.id).toBe("string");
      expect(typeof user.name).toBe("string");
      expect(typeof user.email).toBe("string");
      expect(typeof user.age).toBe("number");
    }
  } else {
    console.log("No users found - empty list.");
  }
});

test("GET users filtered by name", async ({ request }) => {
  const res = await request.get(`${base}?name=Isabel`);
  expect(res.status()).toBe(200);
  const data = await res.json();
  for (const user of data) {
    expect(user.name).toContain("Isabel Haley");
  }
});

test("GET users sorted by age ascending", async ({ request }) => {
  const res = await request.get(`${base}?sortBy=age&order=asc`);
  expect(res.status()).toBe(200);
  const data = await res.json();

  const ages = data.map((u: any) => u.age);
  const sorted = [...ages].sort((a, b) => a - b);

  expect(ages).toEqual(sorted);
});

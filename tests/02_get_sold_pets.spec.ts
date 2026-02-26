// tests/petstore-api.spec.ts
import { test, expect } from "@playwright/test";

test.describe("Petstore API - findByStatus", () => {
  test("should get all sold pets - using request fixture", async ({ request }) => {
    // 1. Make the API request
    const response = await request.get("pet/findByStatus", {
      params: {
        status: "sold",
      },
      headers: {
        Accept: "application/json",
      },
    });

    // 2. Basic response validation
    await expect(response).toBeOK(); // status 200-299
    await expect(response.status()).toBe(200);

    // 3. Get JSON body
    const pets = await response.json();
    console.log(`\n\n\n 👉🏽 response body for sold pets is: \n`, pets);
    // 4. Assertions
    expect(Array.isArray(pets)).toBe(true);

    if (pets.length > 0) {
      // Check that we received at least one pet
      expect(pets.length).toBeGreaterThan(0);

      // Optional: check structure of first pet (you can make this stricter)
      const firstPet = pets[0];
      console.log(`\n\n\n 👉🏽 first pet is: \n`, firstPet);
      expect(firstPet).toHaveProperty("id");
      expect(firstPet).toHaveProperty("name");
      expect(firstPet).toHaveProperty("status");
      expect(firstPet.status).toBe("sold");
    } else {
      // If the response is empty — that's also valid (just no sold pets right now)
      console.log("→ No sold pets found at the moment");
    }

    // you can also log how many pets were returned
    console.log(`Found ${pets.length} sold pets`);
  });
});

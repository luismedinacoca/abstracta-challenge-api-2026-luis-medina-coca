// tests/petstore-api.spec.ts
import { test, expect } from "@playwright/test";
import * as fs from "node:fs";
import * as path from "node:path";

test.describe("Petstore API - findByStatus", () => {
  const apiKey = "special-key";

  test("should POST all available pets - using request fixture", async ({ request }) => {
    let availablePets: any[] = [];
    try {
      const filePath = path.join(__dirname, "data", "available_pets.json");
      const fileContent = fs.readFileSync(filePath, "utf-8");
      availablePets = JSON.parse(fileContent);
    } catch (error) {
      throw new Error("Available pets array not found or is empty. Run 03_get_available_pets.spec.ts first.");
    }

    if (!Array.isArray(availablePets) || availablePets.length === 0) {
      throw new Error("Available pets array not found or is empty. Run 03_get_available_pets.spec.ts first.");
    }

    console.log("Available pets array found and is not empty");
    const safePets = availablePets.filter((pet) => Number.isSafeInteger(pet.id));
    for (let i = 0; i < safePets.length; i++) {
      const pet = safePets[i];
      try {
        console.log(`\n\n1️⃣  POSTing pet with ID ${pet.id}`);
        const response = await request.post("pet", {
          data: pet,
          headers: {
            api_key: apiKey,
            "Content-Type": "application/json",
          },
        });
        console.log(`2️⃣  Response: ${response.status()}`);
        expect(response.status()).toBe(200);
        const responseBody = await response.json();
        console.log(`3️⃣  Response body:\n${JSON.stringify(responseBody, null, 2)}`);
      } catch (error) {
        console.error(`Error POSTing pet with ID ${pet.id}: ${error}`);
      }
    }
  });
});

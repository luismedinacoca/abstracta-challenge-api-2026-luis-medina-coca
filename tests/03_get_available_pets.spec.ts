// tests/petstore-api.spec.ts
import { test, expect } from "@playwright/test";
import * as fs from "node:fs";
import * as path from "node:path";

test.describe("Petstore API - findByStatus", () => {
  test("should get all AVAILABLE pets - using request", async ({ request }) => {
    const arrayOfPets: any[] = [];
    // 1. Make the API request
    const response = await request.get("pet/findByStatus", {
      params: {
        status: "available",
      },
      headers: {
        Accept: "application/json",
      },
    });

    // 2. Basic response validation
    await expect(response).toBeOK();
    await expect(response.status()).toBe(200);

    // 3. Get JSON body
    const pets = await response.json();
    if (Array.isArray(pets) && pets.length > 0) {
      const firstPet = pets[0];
      console.log(`\n\n\n 🔥 first available pet is: \n`, firstPet);
      expect(firstPet).toHaveProperty("id");
      expect(firstPet).toHaveProperty("name");
      expect(firstPet).toHaveProperty("status");
      expect(firstPet.status).toBe("available");
      console.log("Pets is array");
    } else {
      console.log("→ No available pets found at the moment");
    }

    for (let i = 0; i < 5; i++) {
      const index = Math.floor(Math.random() * pets.length);
      const selectedPet = pets[index];
      const isIdSafe = Number.isSafeInteger(selectedPet.id);
      const isIdAlreadyAdded = arrayOfPets.some((pet) => pet.id === selectedPet.id);
      if (isIdSafe && !isIdAlreadyAdded) {
        arrayOfPets.push(selectedPet);
      } else {
        i--;
      }
    }

    // 4. Save the pets to a file
    const filePath = path.join(__dirname, "/data/available_pets.json");
    if (!fs.existsSync(filePath)) {
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
    }
    console.log(`\n 👉🏽 saving available pets to file: ${filePath}`);
    fs.writeFileSync(filePath, JSON.stringify(arrayOfPets, null, 2));
    console.log(`\n available pets saved to file: ${filePath} 👍🏽`);
  });
});

import { test, expect } from "@playwright/test";

test.describe("Petstore API - Create pets with different statuses", () => {
  // baseURL configurado en playwright.config.ts
  // API key mencionada en la documentación para testing
  const apiKey = "special-key";

  test("should create 5 available, 4 pending, and 1 sold pets", async ({ request }) => {
    // Use a timestamp as a base for unique IDs to avoid conflicts
    const baseId = Date.now();
    const createdPetIds: number[] = [];

    // Helper function to create a single pet
    const createPet = async (status: "available" | "pending" | "sold", index: number) => {
      const petId = baseId + index;
      const newPet = {
        id: petId,
        category: {
          id: 0,
          name: "string",
        },
        name: `TestPet_${status}_${index}`,
        photoUrls: ["https://placeholrder.com/photo.jpg"],
        tags: [
          {
            id: 0,
            name: "string",
          },
        ],
        status: status,
      };

      const response = await request.post("pet", {
        data: newPet,
        headers: {
          api_key: apiKey,
        },
      });

      // Assert the pet was created successfully
      expect(response.status()).toBe(200);
      const responseBody = await response.json();
      console.log(`\n\n\n 👉🏽 response body for pet with ID ${petId} is: \n`, responseBody);
      expect(responseBody.id).toBe(petId);
      expect(responseBody.status).toBe(status);

      createdPetIds.push(petId);
      console.log(`\n Created pet with ID: ${petId}, Status: ${status}`);
    };

    // Create 5 available pets (indices 0 to 4)
    for (let i = 0; i < 5; i++) {
      await createPet("available", i);
    }

    // Create 4 pending pets (indices 5 to 8)
    for (let i = 5; i < 9; i++) {
      await createPet("pending", i);
    }

    // Create 1 sold pet (index 9)
    await createPet("sold", 9);

    // Optional: Verify each created pet can be fetched by ID
    for (const petId of createdPetIds) {
      const getResponse = await request.get(`pet/${petId}`);
      expect(getResponse.status()).toBe(200);
      const pet = await getResponse.json();
      expect(pet.id).toBe(petId);
      console.log(`Verified pet with ID: ${petId}`);
    }
  });
});

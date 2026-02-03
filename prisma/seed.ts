// prisma/seed.js
import prisma from "../db/db.config.js";

const pets = [
  {
    name: "Whiskers",
    age: 2,
    gender: "MALE",
    species: "CAT",
    documents: ["https://sampleurl.com/doc1.pdf", "https://sampleurl.com/doc11.pdf"],
  },
  {
    name: "Mittens",
    age: 4,
    gender: "FEMALE",
    species: "CAT",
    documents: ["https://sampleurl.com/doc2.pdf"],
  },
  {
    name: "Shadow",
    age: 1,
    gender: "MALE",
    species: "DOG",
    documents: ["https://www.rd.usda.gov/sites/default/files/pdf-sample_0.pdf"],
  },
  {
    name: "Luna",
    age: 3,
    gender: "FEMALE",
    species: "DOG",
    documents: ["https://morth.nic.in/sites/default/files/dd12-13_0.pdf"],
  },
  {
    name: "Bella",
    age: 5,
    gender: "FEMALE",
    species: "DOG",
    documents: ["https://sampleurl.com/doc3.pdf"],
  },
  {
    name: "Max",
    age: 6,
    gender: "MALE",
    species: "CAT",
    documents: ["https://sampleurl.com/doc3.pdf"],
  },
  {
    name: "Charlie",
    age: 2,
    gender: "MALE",
    species: "DOG",
    documents: ["https://sampleurl.com/doc4.pdf"],
  },
  {
    name: "Daisy",
    age: 1,
    gender: "FEMALE",
    species: "DOG",
    documents: ["https://sampleurl.com/doc5.pdf"],
  },
  {
    name: "Simba",
    age: 3,
    gender: "MALE",
    species: "CAT",
    documents: ["https://sampleurl.com/doc6.pdf"],
  },
  {
    name: "Cleo",
    age: 4,
    gender: "FEMALE",
    species: "CAT",
    documents: ["https://sampleurl.com/doc7.pdf"],
  },
  {
    name: "Rocky",
    age: 2,
    gender: "MALE",
    species: "DOG",
    documents: ["https://sampleurl.com/doc7.pdf"],
  },
  {
    name: "Molly",
    age: 3,
    gender: "FEMALE",
    species: "CAT",
    documents: ["https://sampleurl.com/doc8.pdf"],
  },
  {
    name: "Oscar",
    age: 5,
    gender: "MALE",
    species: "CAT",
    documents: ["https://sampleurl.com/doc9.pdf"],
  },
  {
    name: "Lilly",
    age: 2,
    gender: "FEMALE",
    species: "DOG",
    documents: ["https://sampleurl.com/doc10.pdf"],
  },
  {
    name: "Toby",
    age: 1,
    gender: "MALE",
    species: "DOG",
    documents: ["https://sampleurl.com/doc11.pdf"],
  },
  {
    name: "Lucy",
    age: 4,
    gender: "FEMALE",
    species: "CAT",
    documents: ["https://sampleurl.com/doc12.pdf"],
  },
  {
    name: "Leo",
    age: 3,
    gender: "MALE",
    species: "DOG",
    documents: ["https://sampleurl.com/doc13.pdf"],
  },
  {
    name: "Sophie",
    age: 2,
    gender: "FEMALE",
    species: "DOG",
    documents: ["https://sampleurl.com/doc14.pdf"],
  },
  {
    name: "Buddy",
    age: 6,
    gender: "MALE",
    species: "CAT",
    documents: ["https://sampleurl.com/doc15.pdf"],
  },
  {
    name: "Chloe",
    age: 5,
    gender: "FEMALE",
    species: "CAT",
    documents: ["https://sampleurl.com/doc16.pdf"],
  },
];

async function main() {
  console.log("Seeding pets...");

  for (const pet of pets) {
    await prisma.pet_Detail.create({ data: pet });
    console.log(`Created pet: ${pet.name}`);
  }

  console.log("Seeding completed!");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

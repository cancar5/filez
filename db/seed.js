import db from "#db/client";
import { faker } from "@faker-js/faker";

import { createFolder } from "#db/queries/folders";
import { createFile } from "#db/queries/files";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  //Create 3 folders
  const folders = [];
  for (let i = 0; i <= 3; i++) {
    const folder = await createFolder({
      name: faker.company.name(),
    });
    folders.push(folder);
  }

  //Create 5 files
  for (const folder of folders) {
    for (let i = 0; i < 5; i++) {
      await createFile({
        name: faker.system.fileName(),
        size: faker.number.int({ min: 10, max: 60 }),
        folder_id: folder.id,
      });
    }
  }
}

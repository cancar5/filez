import db from "#db/client";

export async function createFolder({ name }) {
  const sql = `
  INSERT INTO folders (name)
  VALUES ($1)
  RETURNING *
  `;
  const { rows } = await db.query(sql, [name]);
  return rows[0];
}

export async function getFolders() {
  const sql = `
SELECT *
FROM folders
`;
  const { rows } = await db.query(sql);
  console.log("rows", rows);
  return rows;
}

export async function getFolderById(id) {
  const sql = `
SELECT *
FROM folders
WHERE id = $1;
`;
  const { rows } = await db.query(sql, [id]);
  return rows[0];
}

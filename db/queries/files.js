import db from "#db/client";

export async function createFile({ name, size, folder_id }) {
  const sql = `
  INSERT INTO files (name, size, folder_id)
  VALUES ($1, $2, $3)
  RETURNING *
  `;
  const values = [name, size, folder_id];
  const { rows } = await db.query(sql, values);
  return rows[0];
}

//***SEE IF THERES ANOTHER WAY FOR */
export async function getFiles() {
  const sql = `
SELECT 
      files.*,
      folders.name AS folder_name
    FROM files
    JOIN folders
      ON folders.id = files.folder_id;
`;
  const { rows } = await db.query(sql);
  console.log("rows", rows);
  return rows;
}

export async function getFileById(id) {
  // TODO
  const sql = `
SELECT *
FROM files
WHERE id = $1;
`;
  const { rows } = await db.query(sql, [id]);
  return rows;
}

//get all files that belong to folder
export async function getFilesByFolderId(folderId) {
  const sql = `
  SELECT * 
  FROM files 
  WHERE folder_id = $1
  `;
  const { rows } = await db.query(sql, [folderId]);
  return rows; //need to return an array of files
}

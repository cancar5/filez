import express from "express";
const router = express.Router();
export default router;

import { getFolderById, getFolders, createFolder } from "#db/queries/folders";
import { getFileById, createFile, getFilesByFolderId } from "#db/queries/files";

//SENDS array of all folders
router.get("/", async (request, response) => {
  const folders = await getFolders();

  response.send(folders);
});

//GET folders/:id
router.get("/:id", async (request, response) => {
  const { id } = request.params;

  //check if folder exists
  const folder = await getFolderById(Number(id));
  if (!folder) {
    return response.status(404).send(`Folder with id ${id} was not found`);
  }
  //then retrieve files that belong to folder
  const files = await getFilesByFolderId(Number(id));
  folder.files = files;

  return response.send(folder);
});

//POST /folders
//careful of order
router.post("/:id/files", async (request, response) => {
  console.log("body", request.body);
  const { id } = request.params;
  if (!request.body) {
    return response.status(400).send("Request body is required");
  }
  const { name, size, folder_id } = request.body;

  if (!name) {
    return response.status(400).send("Name is required");
  }

  if (typeof name !== "string") {
    return response.status(400).send("Name must be string");
  }

  if (name.trim() === "") {
    return response.status(400).send("Name cannot be empty");
  }
  const folder = await getFolderById(Number(id));

  if (!folder) {
    return response.status(404).send("Folder not found");
  }

  //creates new file inside folder
  const file = await createFile({ name, size, folder_id: id });
  return response.status(201).send(file);
});

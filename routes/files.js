import express from "express";
const router = express.Router();
export default router;

import {
  getFile,
  getFiles,
  createFile,
  getFilesByFolderId,
} from "#db/queries/files";
import { getFolderById } from "#db/queries/folders";

//SENDS array of all files
router.get("/", async (req, res) => {
  const files = await getFiles();

  res.send(files);
});

//GET files/:id
router.get("/:id", async (request, response) => {
  const { id } = request.params;
  const file = await getFile(Number(id));

  if (!file) {
    return response.status(404).send(`File with id ${id} was not found`);
  }
  response.send(file);
});

//POST /files
router.post("/", async (request, response) => {
  console.log("body", request.body);
  if (!request.body) {
    return response.status(400).send("Request body is required");
  }
  const { name } = request.body;

  if (typeof name !== "string") {
    return response.status(400).send("Name must be string");
  }

  if (name.trim() === "") {
    return response.status(400).send("Name cannot be empty");
  }

  if (!name) {
    return response.status(400).send("Name is required");
  }
  const file = await createFile(name);
  return response.status(201).json(file);
});

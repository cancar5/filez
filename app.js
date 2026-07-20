import express from "express";
const app = express();
export default app;

import foldersRouter from "./routes/folder";

import filesRouter from "./routes/files";

import { getFolders, getFolderById, createFolder } from "#db/queries/folders";

app.use((request, response, next) => {
  console.log(`${request.method} ${request.path}`);
  next(); // move our middleware
});

app.use(express.json());

app.use("/folders", foldersRouter);

app.use("/files", filesRouter);

app.use((error, request, response, next) => {
  console.error("There was an error:", error);
  response.status(500).send("Something went wrong!");
});

import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = process.env.PORT || 3001;
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const buildDirectory = path.join(currentDirectory, "dist");

app.use(express.static(buildDirectory));
app.use((request, response) => {
  response.sendFile(path.join(buildDirectory, "index.html"));
});

app.listen(port, () => {
  console.log(`Worldcar frontend listening on port ${port}`);
});

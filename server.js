import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { project } from "./data/project.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

function getActiveId(candidate) {
  return project.analyses.some((analysis) => analysis.id === candidate)
    ? candidate
    : project.analyses[0].id;
}

app.get("/", (req, res) => {
  res.render("index", {
    project,
    activeId: getActiveId(req.query.tema),
    notFound: false
  });
});

app.get("/mote/:id", (req, res) => {
  const activeId = getActiveId(req.params.id);

  if (activeId !== req.params.id) {
    res.status(404);
  }

  res.render("index", {
    project,
    activeId,
    notFound: activeId !== req.params.id
  });
});

app.get("/tema/:id", (req, res) => {
  res.redirect(301, `/mote/${req.params.id}`);
});

app.get("/api/analyser", (req, res) => {
  res.json(project.analyses);
});

app.use((req, res) => {
  res.status(404).render("index", {
    project,
    activeId: project.analyses[0].id,
    notFound: true
  });
});

app.listen(port, () => {
  console.log(`Kulturmoter i Skyrim kjører på http://localhost:${port}`);
});

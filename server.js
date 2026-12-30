const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "data", "coffees.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function readCoffees() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function saveCoffees(coffees) {
  const tempFile = DATA_FILE + ".tmp";
  fs.writeFileSync(tempFile, JSON.stringify(coffees, null, 2));
  fs.renameSync(tempFile, DATA_FILE);
}

app.get("/api/coffees", (req, res) => {
  res.json(readCoffees());
});

app.post("/api/coffees/:id/vote", (req, res) => {
  const coffees = readCoffees();
  const coffee = coffees.find(item => item.id === Number(req.params.id));

  if (!coffee) {
    return res.status(404).json({ error: "Coffee not found." });
  }

  coffee.votes += 1;
  saveCoffees(coffees);
  res.json({ message: "Vote counted!", coffee });
});

app.get("/api/leaderboard", (req, res) => {
  const leaderboard = [...readCoffees()].sort(
    (a, b) => b.votes - a.votes || a.name.localeCompare(b.name)
  );
  res.json(leaderboard);
});

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => {
  console.log(`Coffee Rating App running at http://localhost:${PORT}`);
});
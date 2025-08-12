const express = require('express');
const path = require('path');
const app = express();

const data = require('./data/tournaments.json');

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api', (req, res) => {
  const { game, name, minTeams, maxTeams } = req.query;
  let results = data;

  if (game) results = results.filter(t => t.game.toLowerCase() === game.toLowerCase());
  if (name) results = results.filter(t => t.name.toLowerCase().includes(name.toLowerCase()));
  if (minTeams) results = results.filter(t => Number(t.teams) >= Number(minTeams));
  if (maxTeams) results = results.filter(t => Number(t.teams) <= Number(maxTeams));

  res.json(results);
});

app.get('/api/items', (req, res) => {
  res.json(data);
});

app.get('/api/tournaments/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = data.find(t => t.id === id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Esports API running on http://localhost:${PORT}`);
});

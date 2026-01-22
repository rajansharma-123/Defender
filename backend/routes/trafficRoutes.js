let stats = {
  totalRequests: 0,
  blockedIPs: []
};

app.use((req, res, next) => {
  stats.totalRequests++;
  next();
});

app.get("/stats", (req, res) => {
  res.json(stats);
});

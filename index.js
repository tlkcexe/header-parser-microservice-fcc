// your first API endpoint... 
app.get("/api/hello", function (req, res) {
  res.json({greeting: 'hello API'});
});

// --- Ο ΔΙΚΟΣ ΜΑΣ ΚΩΔΙΚΑΣ ΞΕΚΙΝΑΕΙ ΕΔΩ ---
app.get("/api/whoami", (req, res) => {
  res.json({
    ipaddress: req.ip,
    language: req.headers["accept-language"],
    software: req.headers["user-agent"]
  });
});
// --- Ο ΔΙΚΟΣ ΜΑΣ ΚΩΔΙΚΑΣ ΤΕΛΕΙΩΝΕΙ ΕΔΩ ---
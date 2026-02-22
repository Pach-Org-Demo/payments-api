const express = require("express");
const app = express();

app.get("/health", (req, res) => res.json({ ok: true }));

app.listen(3000, () => console.log("payments-api listening on 3000"));

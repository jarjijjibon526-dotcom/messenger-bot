const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("JARJIJ BOT is Online!");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("JARJIJ BOT Started!");
});

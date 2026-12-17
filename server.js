
const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;


app.get("/", (req, res) => {
  res.json({
    message: "Hello from my DevSecOps project!"
  });
});


app.get("/health", (req, res) => {
  res.json({
    status: "OK"
  });
});



module.exports = app;

if (require.main === module) {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}
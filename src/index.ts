import express from "express";

const app = express();
const port = process.env.PORT || 4000;

app.get("/hello", (_, res) => {
  res.send("Hello from Express + TypeScript!");
});

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});

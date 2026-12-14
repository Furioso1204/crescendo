const path = require("path");
const express = require("express");
const connectDB = require("./config/db");
const diariesRouter = require("./routes/diaries");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.use("/api/diaries", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
}, diariesRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "서버 오류가 발생했습니다." });
});

module.exports = app;
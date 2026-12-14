const express = require("express");
const mongoose = require("mongoose");
const Diary = require("../models/Diary");

const router = express.Router();

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

router.get("/", async (req, res, next) => {
  try {
    const diaries = await Diary.find().sort({ createdAt: -1 }).lean();
    res.json(diaries);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { title, content, mood } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: "제목과 내용을 모두 입력하세요." });
    }

    const created = await Diary.create({ title, content, mood });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ message: "올바르지 않은 일기 ID입니다." });
    }

    const { title, content, mood } = req.body;
    const updated = await Diary.findByIdAndUpdate(
      id,
      { title, content, mood },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "일기를 찾을 수 없습니다." });
    }

    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ message: "올바르지 않은 일기 ID입니다." });
    }

    const deleted = await Diary.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "일기를 찾을 수 없습니다." });
    }

    res.json({ message: "삭제되었습니다.", id: deleted._id });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
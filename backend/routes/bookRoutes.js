const express = require("express");
const router = express.Router();
const Book = require("../models/Book");


// 1️⃣ INSERT (Add Book)
router.post("/", async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).json(book);
  } catch (error) {
    res.status(400).json({ error: "Invalid book data" });
  }
});


// 2️⃣ READ ALL BOOKS
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});


// 2️⃣ READ BY CATEGORY
router.get("/category/:category", async (req, res) => {
  const books = await Book.find({ category: req.params.category });
  res.json(books);
});


// 2️⃣ READ BOOKS AFTER 2015
router.get("/after/2015", async (req, res) => {
  const books = await Book.find({ publishedYear: { $gt: 2015 } });
  res.json(books);
});


// 3️⃣ UPDATE COPIES
router.put("/copies/:id", async (req, res) => {
  try {
    const { change } = req.body;

    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: "Book not found" });

    if (book.availableCopies + change < 0) {
      return res.status(400).json({ error: "Negative stock not allowed" });
    }

    book.availableCopies += change;
    await book.save();
    res.json(book);
  } catch {
    res.status(400).json({ error: "Invalid update" });
  }
});


// 3️⃣ UPDATE CATEGORY
router.put("/category/:id", async (req, res) => {
  const book = await Book.findByIdAndUpdate(
    req.params.id,
    { category: req.body.category },
    { new: true }
  );

  if (!book) return res.status(404).json({ error: "Book not found" });
  res.json(book);
});


// 4️⃣ DELETE IF COPIES = 0
router.delete("/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) return res.status(404).json({ error: "Book not found" });

  if (book.availableCopies !== 0) {
    return res.status(400).json({ error: "Copies must be 0 to delete" });
  }

  await book.deleteOne();
  res.json({ message: "Book deleted" });
});

module.exports = router;

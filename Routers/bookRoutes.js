const express = require("express");
const bookRoutes = require("./Routers/bookRouters");  // if folder has capital R

const router = express.Router();

// Add new book
router.post("/books", async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all books
router.get("/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// Update book by ID
router.put("/books/:id", async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(book);
});

// Delete book
router.delete("/books/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Book deleted" });
});

module.exports = router;

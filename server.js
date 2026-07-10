const express = require("express");

const app = express();
const PORT = 3000;

// Middleware: parses incoming JSON request bodies
app.use(express.json());

// Temporary in-memory data
let books = [
  { id: 1, title: "Harry Potter" },
  { id: 2, title: "Lord of the Rings" }
];

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "HICT 32022 Week 3 Node API is running",
    endpoints: {
      getBooks: "GET /api/books",
      addBook: "POST /api/books"
    }
  });
});

// GET: Read all books
app.get("/api/books", (req, res) => {
  res.status(200).json(books);
});

// POST: Add a new book
app.post("/api/books", (req, res) => {
  const { id, title } = req.body;

  if (id === undefined || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({
      message: "Both id and a valid title are required."
    });
  }

  const duplicateBook = books.find((book) => book.id === id);

  if (duplicateBook) {
    return res.status(409).json({
      message: "A book with this id already exists."
    });
  }

  const newBook = {
    id,
    title: title.trim()
  };

  books.push(newBook);

  return res.status(201).json({
    message: "Book added successfully!",
    book: newBook
  });
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found."
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

let books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    price: 499,
  },
];

app.get("/", (req, res) => {
  res.send("Backend Running");
});

app.get("/books", (req, res) => {
  res.json(books);
});

app.post("/books", (req, res) => {
  const newBook = {
    id: books.length + 1,
    ...req.body,
  };

  books.push(newBook);

  res.json(newBook);
});

app.patch("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  books = books.map((book) =>
    book.id === id
      ? { ...book, ...req.body }
      : book
  );

  res.json({
    message: "Book updated successfully",
  });
});


app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  books = books.filter((book) => book.id !== id);

  res.json({ message: "Book deleted" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
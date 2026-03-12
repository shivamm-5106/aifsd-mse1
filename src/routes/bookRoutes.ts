import express from "express";
import { addBook, getBooks, updateBook, deleteBook, searchBooks } from "../controllers/bookController.js";

const router = express.Router();



router.post("/books", addBook);

router.get("/books", getBooks);

router.put("/books/:id", updateBook);

router.delete("/books/:id", deleteBook);

router.get("/books/search", searchBooks);

export default router;
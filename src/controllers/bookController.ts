import type { Request, Response } from "express";
import Book from "../models/book.js";

export const addBook = async (req: Request, res: Response): Promise<void> => {
    try {
        const book = new Book(req.body);
        await book.save();
        res.status(201).json(book);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getBooks = async (req: Request, res: Response): Promise<void> => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const updateBook = async (req: Request, res: Response): Promise<void> => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(book);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteBook = async (req: Request, res: Response): Promise<void> => {
    try {
        await Book.findByIdAndDelete(req.params.id);
        res.json({ message: "Book deleted" });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const searchBooks = async (req: Request, res: Response): Promise<void> => {
    try {
        const { title, author } = req.query;

        const query: any = {};

        if (title) query.title = new RegExp(title as string, "i");
        if (author) query.author = new RegExp(author as string, "i");

        const books = await Book.find(query);

        res.json(books);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
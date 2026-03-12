import mongoose from 'mongoose';

interface IBook {
    bookId: string;
    title: string;
    author: string;
    isbn: string;
    publisher: string;
    publicationYear: number;
    genre: string;
    availableCopies: number;
    totalCopies: number;
    shelfLocation: string;
    bookType: 'Reference' | 'Circulating';
    status: 'Available' | 'CheckedOut';
}

const bookSchema = new mongoose.Schema<IBook>({
    bookId: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    author: { type: String, required: true },
    isbn: { type: String, required: true, unique: true },
    publisher: { type: String, required: true },
    publicationYear: { type: Number, required: true },
    genre: { type: String, required: true },
    availableCopies: { type: Number, required: true },
    totalCopies: { type: Number, required: true },
    shelfLocation: { type: String,required: true },
    bookType: { type: String,enum:['Reference','Circulating'], required: true },
    status: { type: String,enum:['Available','CheckedOut'], required: true },
},{timestamps: true});

const Book = mongoose.model<IBook>('Book', bookSchema);
export default Book;
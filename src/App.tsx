import React, { useState, useEffect } from 'react';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import { Book } from './types';
import { getBooks, addBook, deleteBook, updateBookStatus } from './api/bookApi';
import './App.css';

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchBooks = async () => {
    setIsLoading(true);
    const data = await getBooks();
    setBooks(data);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleAddBook = async (newBook: Omit<Book, '_id'>) => {
    const addedBook = await addBook(newBook);
    if (addedBook) {
      setBooks([...books, addedBook]);
    }
  };

  const handleDeleteBook = async (id: string) => {
    const success = await deleteBook(id);
    if (success) {
      setBooks(books.filter((book) => book._id !== id));
    }
  };

  const handleUpdateStatus = async (id: string, newStatus: Book['status']) => {
    const success = await updateBookStatus(id, newStatus);
    if (success) {
      setBooks(books.map((book) => (book._id === id ? { ...book, status: newStatus } : book)));
    }
  };

  return (
    <div className="App">
      <h1>Catálogo de Livros</h1>
      <BookForm onAddBook={handleAddBook} />
      <hr />
      <h2>Livros Disponíveis</h2>
      {isLoading ? (
        <p>Carregando livros...</p>
      ) : (
        <BookList
          books={books}
          onDelete={handleDeleteBook}
          onUpdateStatus={handleUpdateStatus}
        />
      )}
    </div>
  );
};

export default App;
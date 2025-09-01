// src/components/BookForm.tsx

import React, { useState, ChangeEvent, FormEvent } from 'react';
import { BookFormProps, Book } from '../types/index';

const BookForm: React.FC<BookFormProps> = ({ onAddBook }) => {
  const [book, setBook] = useState<Omit<Book, '_id'>>({
    title: '',
    author: '',
    status: 'Não lido',
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setBook((prevBook) => ({
      ...prevBook,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (book.title && book.author) {
      onAddBook(book);
      setBook({ title: '', author: '', status: 'Não lido' }); // Limpa o formulário
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', width: '300px', gap: '10px' }}>
      <input
        type="text"
        name="title"
        value={book.title}
        onChange={handleChange}
        placeholder="Título do livro"
        required
      />
      <input
        type="text"
        name="author"
        value={book.author}
        onChange={handleChange}
        placeholder="Autor"
        required
      />
      <select name="status" value={book.status} onChange={handleChange}>
        <option value="Não lido">Não lido</option>
        <option value="Lido">Lido</option>
      </select>
      <button type="submit">Adicionar Livro</button>
    </form>
  );
};

export default BookForm;
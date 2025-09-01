import React from 'react';
import { BookListProps } from '../types/index';
import BookItem from './BookItem';

const BookList: React.FC<BookListProps> = ({ books, onDelete, onUpdateStatus }) => {
  return (
    <div>
      {books.length > 0 ? (
        books.map((book) => (
          <BookItem
            key={book._id}
            book={book}
            onDelete={onDelete}
            onUpdateStatus={onUpdateStatus}
          />
        ))
      ) : (
        <p>Nenhum livro encontrado. Adicione um novo!</p>
      )}
    </div>
  );
};

export default BookList;
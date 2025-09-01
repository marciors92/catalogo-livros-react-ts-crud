import React from 'react';
import { BookItemProps } from '../types/index';

const BookItem: React.FC<BookItemProps> = ({ book, onDelete, onUpdateStatus }) => {
  const toggleStatus = () => {
    const newStatus = book.status === 'Lido' ? 'Não lido' : 'Lido';
    if (book._id) {
      onUpdateStatus(book._id, newStatus);
    }
  };

  const handleDelete = () => {
    if (book._id) {
      onDelete(book._id);
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
      <h4>{book.title}</h4>
      <p><strong>Autor:</strong> {book.author}</p>
      <p><strong>Status:</strong> {book.status}</p>
      <button onClick={toggleStatus}>
        {book.status === 'Lido' ? 'Marcar como Não lido' : 'Marcar como Lido'}
      </button>
      <button onClick={handleDelete} style={{ marginLeft: '10px', backgroundColor: 'red', color: 'white' }}>
        Remover
      </button>
    </div>
  );
};

export default BookItem;
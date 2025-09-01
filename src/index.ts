export interface Book {
  _id?: string; // O ID é opcional na criação, mas presente na resposta da API
  title: string;
  author: string;
  status: 'Lido' | 'Não lido';
}

export interface BookFormProps {
  onAddBook: (book: Omit<Book, '_id'>) => void;
}

export interface BookItemProps {
  book: Book;
  onDelete: (id: string) => void;
  onUpdateStatus: (id: string, newStatus: Book['status']) => void;
}

export interface BookListProps {
  books: Book[];
  onDelete: (id: string) => void;
  onUpdateStatus: (id: string, newStatus: Book['status']) => void;
}
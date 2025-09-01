// src/api/bookApi.ts

import axios from 'axios';
import { Book } from '../types/index';

const API_BASE_URL = 'https://crudcrud.com/api/e5389b42a3484bc28dd325808e22ac08';

export const getBooks = async (): Promise<Book[]> => {
  try {
    const response = await axios.get(API_BASE_URL);
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar livros:', error);
    return [];
  }
};

export const addBook = async (newBook: Omit<Book, '_id'>): Promise<Book | null> => {
  try {
    const response = await axios.post(API_BASE_URL, newBook);
    return response.data;
  } catch (error) {
    console.error('Erro ao adicionar livro:', error);
    return null;
  }
};

export const deleteBook = async (id: string): Promise<boolean> => {
  try {
    await axios.delete(`${API_BASE_URL}/${id}`);
    return true;
  } catch (error) {
    console.error('Erro ao remover livro:', error);
    return false;
  }
};

export const updateBookStatus = async (id: string, newStatus: Book['status']): Promise<boolean> => {
  try {
    // A API crudcrud.com exige que enviemos o objeto completo para o PUT,
    // então precisamos buscar o livro primeiro para obter os outros dados.
    const response = await axios.get(`${API_BASE_URL}/${id}`);
    const currentBook = response.data as Book;

    const updatedBook = {
      title: currentBook.title,
      author: currentBook.author,
      status: newStatus,
    };
    
    await axios.put(`${API_BASE_URL}/${id}`, updatedBook);
    return true;
  } catch (error) {
    console.error('Erro ao atualizar status do livro:', error);
    return false;
  }
};
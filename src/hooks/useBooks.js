import { useState, useEffect } from 'react'
import { initializeBooks, saveBooks } from '../utils/storage'
import { mockBooks } from '../data/mockBooks'

export const useBooks = () => {
  const [books, setBooks] = useState([])

  useEffect(() => {
    const initialBooks = initializeBooks(mockBooks)
    setBooks(initialBooks)
  }, [])

  const updateBooks = (newBooks) => {
    setBooks(newBooks)
    saveBooks(newBooks)
  }

  const updateBook = (bookId, updates) => {
    const newBooks = books.map(book =>
      book.id === bookId ? { ...book, ...updates } : book
    )
    updateBooks(newBooks)
  }

  const addBook = (newBook) => {
    const newBooks = [...books, newBook]
    updateBooks(newBooks)
  }

  const deleteBook = (bookId) => {
    const newBooks = books.filter(book => book.id !== bookId)
    updateBooks(newBooks)
  }

  return {
    books,
    updateBook,
    addBook,
    deleteBook,
    updateBooks
  }
}

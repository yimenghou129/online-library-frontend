import { useState, useEffect } from 'react'
import { initializeBooks, saveBooks } from '../utils/storage'
import { mockBooks } from '../data/mockBooks'
import {
  isSupabaseConfigured,
  checkSupabaseConnection,
  fetchBooksFromSupabase,
  insertBookToSupabase,
  updateBookInSupabase,
  deleteBookFromSupabase
} from '../utils/supabaseBooks'

export const useBooks = () => {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [supabaseStatus, setSupabaseStatus] = useState({ ok: false, message: '' })

  useEffect(() => {
    let cancelled = false
    async function load() {
      const status = await checkSupabaseConnection()
      if (!cancelled) setSupabaseStatus(status)

      if (isSupabaseConfigured() && status.ok) {
        const data = await fetchBooksFromSupabase()
        if (!cancelled) {
          if (data !== null) {
            const list = data.length ? data : mockBooks
            setBooks(list)
            saveBooks(list)
            if (data.length === 0) {
              for (const book of mockBooks) {
                await insertBookToSupabase(book)
              }
              setBooks(mockBooks)
              saveBooks(mockBooks)
            }
          } else {
            setBooks(initializeBooks(mockBooks))
          }
        }
      } else {
        setBooks(initializeBooks(mockBooks))
      }
      if (!cancelled) setLoading(false)
    }
    load()
    return () => { cancelled = true }
  }, [])

  const updateBooks = async (newBooks) => {
    setBooks(newBooks)
    if (!isSupabaseConfigured()) {
      saveBooks(newBooks)
      return
    }
    const existing = await fetchBooksFromSupabase()
    const existingIds = new Set((existing || []).map(b => b.id))
    const newIds = new Set(newBooks.map(b => b.id))
    for (const id of existingIds) {
      if (!newIds.has(id)) await deleteBookFromSupabase(id)
    }
    for (const book of newBooks) {
      if (existingIds.has(book.id)) {
        await updateBookInSupabase(book.id, book)
      } else {
        await insertBookToSupabase(book)
      }
    }
  }

  const updateBook = async (bookId, updates) => {
    const newBooks = books.map(book =>
      book.id === bookId ? { ...book, ...updates } : book
    )
    setBooks(newBooks)
    if (isSupabaseConfigured()) {
      const ok = await updateBookInSupabase(bookId, updates)
      if (!ok) saveBooks(newBooks)
    } else {
      saveBooks(newBooks)
    }
  }

  const addBook = async (newBook) => {
    const newBooks = [...books, newBook]
    setBooks(newBooks)
    if (isSupabaseConfigured()) {
      const ok = await insertBookToSupabase(newBook)
      if (!ok) saveBooks(newBooks)
    } else {
      saveBooks(newBooks)
    }
  }

  const deleteBook = async (bookId) => {
    const newBooks = books.filter(book => book.id !== bookId)
    setBooks(newBooks)
    if (isSupabaseConfigured()) {
      const ok = await deleteBookFromSupabase(bookId)
      if (!ok) saveBooks(newBooks)
    } else {
      saveBooks(newBooks)
    }
  }

  return {
    books,
    loading,
    supabaseConnected: isSupabaseConfigured() && supabaseStatus.ok,
    supabaseStatus,
    updateBook,
    addBook,
    deleteBook,
    updateBooks
  }
}

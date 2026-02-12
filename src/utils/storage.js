const STORAGE_KEY = 'online-library-books'

export const loadBooks = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (error) {
    console.error('Failed to load books from localStorage:', error)
  }
  return null
}

export const saveBooks = (books) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books))
  } catch (error) {
    console.error('Failed to save books to localStorage:', error)
  }
}

export const initializeBooks = (defaultBooks) => {
  const stored = loadBooks()
  if (!stored || stored.length === 0) {
    saveBooks(defaultBooks)
    return defaultBooks
  }
  return stored
}

import { useState, useMemo } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import BookGrid from './components/BookGrid'
import BookDetail from './components/BookDetail'
import AddBookForm, { getEmptyFormData, bookToFormData } from './components/AddBookForm'
import { useBooks } from './hooks/useBooks'

function App() {
  const { books, updateBook, addBook, deleteBook } = useBooks()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedTag, setSelectedTag] = useState(null)
  const [selectedBook, setSelectedBook] = useState(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  // formOpenState: null (closed) | 'add' | { mode: 'edit', book }
  const [formOpenState, setFormOpenState] = useState(null)

  // 过滤书籍
  const filteredBooks = useMemo(() => {
    return books.filter(book => {
      // 状态筛选
      if (activeTab !== 'all' && book.status !== activeTab) {
        return false
      }

      // 分类筛选
      if (selectedCategory && (!book.categories || !book.categories.includes(selectedCategory))) {
        return false
      }

      // 标签筛选
      if (selectedTag && (!book.tags || !book.tags.includes(selectedTag))) {
        return false
      }

      // 搜索筛选
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesTitle = book.title?.toLowerCase().includes(query)
        const matchesAuthor = book.author?.toLowerCase().includes(query)
        const matchesTags = book.tags?.some(tag => tag.toLowerCase().includes(query))
        const matchesReview = book.review?.toLowerCase().includes(query)
        
        if (!matchesTitle && !matchesAuthor && !matchesTags && !matchesReview) {
          return false
        }
      }

      return true
    })
  }, [books, activeTab, selectedCategory, selectedTag, searchQuery])

  const handleBookClick = (book) => {
    setSelectedBook(book)
    setIsDetailOpen(true)
  }

  const handleCloseDetail = () => {
    setIsDetailOpen(false)
    setSelectedBook(null)
  }

  const handleUpdateBook = (bookId, updates) => {
    updateBook(bookId, updates)
    // 更新当前选中的书籍
    if (selectedBook && selectedBook.id === bookId) {
      setSelectedBook({ ...selectedBook, ...updates })
    }
  }

  const handleAddBook = () => {
    setFormOpenState('add')
  }

  const handleAddBookSubmit = (newBook) => {
    addBook(newBook)
  }

  const handleEditBook = (book) => {
    setIsDetailOpen(false)
    setFormOpenState({ mode: 'edit', book })
  }

  const handleUpdateBookFromForm = (bookId, updates) => {
    updateBook(bookId, updates)
    setFormOpenState(null)
  }

  const handleCloseForm = () => {
    setFormOpenState(null)
  }

  const handleDeleteBook = (bookId) => {
    deleteBook(bookId)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onAddBook={handleAddBook}
      />
      
      <div className="flex">
        <Sidebar
          books={books}
          selectedCategory={selectedCategory}
          selectedTag={selectedTag}
          onCategoryChange={setSelectedCategory}
          onTagChange={setSelectedTag}
        />
        
        <main className="flex-1 p-6">
          <BookGrid
            books={filteredBooks}
            onBookClick={handleBookClick}
          />
        </main>
      </div>

      <BookDetail
        book={selectedBook}
        isOpen={isDetailOpen}
        onClose={handleCloseDetail}
        onUpdate={handleUpdateBook}
        onDelete={handleDeleteBook}
        onEdit={handleEditBook}
      />

      <AddBookForm
        key={formOpenState === null ? 'closed' : formOpenState === 'add' ? 'add' : `edit-${formOpenState.book?.id}`}
        isOpen={formOpenState !== null}
        onClose={handleCloseForm}
        onAdd={handleAddBookSubmit}
        editingBook={formOpenState?.mode === 'edit' ? formOpenState.book : null}
        onUpdate={handleUpdateBookFromForm}
        initialFormData={
          formOpenState === null
            ? null
            : formOpenState === 'add'
              ? getEmptyFormData()
              : bookToFormData(formOpenState.book)
        }
      />
    </div>
  )
}

export default App

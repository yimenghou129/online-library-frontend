import BookCard from './BookCard'

const BookGrid = ({ books, onBookClick }) => {
  if (books.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        <p>暂无书籍</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {books.map(book => (
        <BookCard
          key={book.id}
          book={book}
          onClick={() => onBookClick(book)}
        />
      ))}
    </div>
  )
}

export default BookGrid

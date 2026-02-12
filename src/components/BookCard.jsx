const BookCard = ({ book, onClick }) => {
  const getStatusLabel = (status) => {
    const labels = {
      'want-to-read': '想读',
      'reading': '在读',
      'finished': '已读'
    }
    return labels[status] || status
  }

  const getStatusColor = (status) => {
    const colors = {
      'want-to-read': 'bg-blue-100 text-blue-700',
      'reading': 'bg-yellow-100 text-yellow-700',
      'finished': 'bg-green-100 text-green-700'
    }
    return colors[status] || 'bg-gray-100 text-gray-700'
  }

  const truncateReview = (text, maxLines = 2) => {
    if (!text) return ''
    const lines = text.split('\n')
    if (lines.length <= maxLines) return text
    return lines.slice(0, maxLines).join('\n') + '...'
  }

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer h-full flex flex-col"
    >
      {/* 封面 */}
      <div className="mb-3">
        <img
          src={book.cover || 'https://via.placeholder.com/200x300?text=No+Cover'}
          alt={book.title}
          className="w-full h-48 object-cover rounded-lg"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/200x300?text=No+Cover'
          }}
        />
      </div>

      {/* 书名和作者 */}
      <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">{book.title}</h3>
      {book.author && (
        <p className="text-sm text-gray-600 mb-2">{book.author}</p>
      )}

      {/* 状态标签 */}
      <div className="mb-2">
        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getStatusColor(book.status)}`}>
          {getStatusLabel(book.status)}
        </span>
      </div>

      {/* 星级评分 */}
      {book.rating && (
        <div className="mb-2 flex items-center gap-1">
          {[1, 2, 3, 4, 5].map(star => (
            <svg
              key={star}
              className={`w-4 h-4 ${star <= book.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      )}

      {/* 标签 */}
      {book.tags && book.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {book.tags.slice(0, 3).map(tag => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs"
            >
              {tag}
            </span>
          ))}
          {book.tags.length > 3 && (
            <span className="px-2 py-0.5 text-gray-500 text-xs">+{book.tags.length - 3}</span>
          )}
        </div>
      )}

      {/* 书评摘要 */}
      {book.review && (
        <p className="text-sm text-gray-600 mt-auto line-clamp-2 whitespace-pre-line">
          {truncateReview(book.review)}
        </p>
      )}
    </div>
  )
}

export default BookCard

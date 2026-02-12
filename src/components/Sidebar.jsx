const Sidebar = ({ books, selectedCategory, selectedTag, onCategoryChange, onTagChange }) => {
  // 统计数量
  const stats = {
    total: books.length,
    wantToRead: books.filter(b => b.status === 'want-to-read').length,
    reading: books.filter(b => b.status === 'reading').length,
    finished: books.filter(b => b.status === 'finished').length
  }

  // 获取所有分类
  const allCategories = [...new Set(books.flatMap(book => book.categories || []))].sort()
  
  // 获取所有标签
  const allTags = [...new Set(books.flatMap(book => book.tags || []))].sort()

  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-6 overflow-y-auto">
      {/* 统计概览 */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-gray-900 mb-4">概览</h2>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">总书本数</span>
            <span className="text-sm font-semibold text-gray-900">{stats.total}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">想读</span>
            <span className="text-sm font-semibold text-gray-900">{stats.wantToRead}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">在读</span>
            <span className="text-sm font-semibold text-gray-900">{stats.reading}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">已读</span>
            <span className="text-sm font-semibold text-gray-900">{stats.finished}</span>
          </div>
        </div>
      </div>

      {/* 分类筛选 */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-gray-900 mb-4">分类</h2>
        <div className="space-y-2">
          <button
            onClick={() => onCategoryChange(null)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
              selectedCategory === null
                ? 'bg-gray-100 text-gray-900 font-medium'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            全部
          </button>
          {allCategories.map(category => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                selectedCategory === category
                  ? 'bg-gray-100 text-gray-900 font-medium'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* 标签筛选 */}
      <div>
        <h2 className="text-sm font-semibold text-gray-900 mb-4">标签</h2>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onTagChange(null)}
            className={`px-3 py-1 rounded-full text-xs transition-colors ${
              selectedTag === null
                ? 'bg-gray-900 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            全部
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => onTagChange(tag)}
              className={`px-3 py-1 rounded-full text-xs transition-colors ${
                selectedTag === tag
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}

export default Sidebar

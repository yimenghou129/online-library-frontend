const Header = ({ searchQuery, onSearchChange, activeTab, onTabChange, onAddBook, supabaseConnected, supabaseStatus }) => {
  const tabs = [
    { id: 'all', label: '全部' },
    { id: 'want-to-read', label: '想读' },
    { id: 'reading', label: '在读' },
    { id: 'finished', label: '读完' }
  ]

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-gray-900">我的图书馆</h1>
            <span
              className={`text-xs px-2 py-0.5 rounded ${
                supabaseConnected ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-800'
              }`}
              title={supabaseStatus?.message || (supabaseConnected ? '数据保存到 Supabase' : '数据保存到本地')}
            >
              {supabaseConnected ? 'Supabase' : '本地'}
            </span>
          </div>
          <button
            onClick={onAddBook}
            className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium"
          >
            + 新增书籍
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="搜索书名、作者、标签..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            />
            <svg
              className="absolute left-3 top-2.5 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <div className="flex gap-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

import { useState } from 'react'

const BookDetail = ({ book, isOpen, onClose, onUpdate, onDelete, onEdit }) => {
  const [rating, setRating] = useState(book?.rating || 0)
  const [isHovering, setIsHovering] = useState(0)
  const notes = book?.notes || []
  const [newNoteContent, setNewNoteContent] = useState('')
  const [isAddingNote, setIsAddingNote] = useState(false)
  const [editingNoteId, setEditingNoteId] = useState(null)
  const [editingNoteContent, setEditingNoteContent] = useState('')

  if (!isOpen || !book) return null

  const handleAddNote = () => {
    const content = newNoteContent.trim()
    if (!content) return
    const newNote = {
      id: Date.now().toString(),
      content,
      createdAt: new Date().toISOString()
    }
    onUpdate(book.id, { notes: [...notes, newNote] })
    setNewNoteContent('')
    setIsAddingNote(false)
  }

  const handleStartEditNote = (note) => {
    setEditingNoteId(note.id)
    setEditingNoteContent(note.content)
  }

  const handleSaveEditNote = () => {
    if (editingNoteId == null) return
    const content = editingNoteContent.trim()
    if (!content) return
    const newNotes = notes.map(n => n.id === editingNoteId ? { ...n, content } : n)
    onUpdate(book.id, { notes: newNotes })
    setEditingNoteId(null)
    setEditingNoteContent('')
  }

  const handleCancelEditNote = () => {
    setEditingNoteId(null)
    setEditingNoteContent('')
  }

  const handleDeleteNote = (noteId) => {
    if (!window.confirm('确定删除这条笔记？')) return
    onUpdate(book.id, { notes: notes.filter(n => n.id !== noteId) })
  }

  const formatNoteDate = (iso) => {
    try {
      const d = new Date(iso)
      return d.toLocaleDateString('zh-CN', { year: 'numeric', month: 'short', day: 'numeric' })
    } catch {
      return ''
    }
  }

  const handleRatingClick = (value) => {
    const newRating = rating === value ? 0 : value
    setRating(newRating)
    onUpdate(book.id, { rating: newRating })
  }

  const getStatusLabel = (status) => {
    const labels = {
      'want-to-read': '想读',
      'reading': '在读',
      'finished': '已读'
    }
    return labels[status] || status
  }

  const handleStatusChange = (newStatus) => {
    const updates = { status: newStatus }
    if (newStatus === 'finished' && !book.finishedDate) {
      updates.finishedDate = new Date().toISOString().split('T')[0]
    }
    onUpdate(book.id, updates)
  }

  const handleDelete = () => {
    if (window.confirm('确定要删除这本书吗？此操作无法撤销。')) {
      onDelete(book.id)
      onClose()
    }
  }

  return (
    <>
      {/* 遮罩层 */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl z-50 overflow-y-auto">
        <div className="p-6">
          {/* 头部 */}
          <div className="flex items-start justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">书籍详情</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* 封面和基本信息 */}
          <div className="flex gap-6 mb-6">
            <img
              src={book.cover || 'https://via.placeholder.com/200x300?text=No+Cover'}
              alt={book.title}
              className="w-32 h-48 object-cover rounded-lg shadow-md"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/200x300?text=No+Cover'
              }}
            />
            <div className="flex-1">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">{book.title}</h3>
              {book.author && (
                <p className="text-lg text-gray-600 mb-4">{book.author}</p>
              )}

              {/* 状态选择 */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">状态</label>
                <div className="flex gap-2">
                  {['want-to-read', 'reading', 'finished'].map(status => (
                    <button
                      key={status}
                      onClick={() => handleStatusChange(status)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        book.status === status
                          ? 'bg-gray-900 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {getStatusLabel(status)}
                    </button>
                  ))}
                </div>
              </div>

              {/* 评分 */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">评分</label>
                <div
                  className="flex items-center gap-1"
                  onMouseLeave={() => setIsHovering(0)}
                >
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      onClick={() => handleRatingClick(star)}
                      onMouseEnter={() => setIsHovering(star)}
                      className="transition-colors"
                    >
                      <svg
                        className={`w-6 h-6 ${
                          star <= (isHovering || rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 分类 */}
          {book.categories && book.categories.length > 0 && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">分类</label>
              <div className="flex flex-wrap gap-2">
                {book.categories.map(category => (
                  <span
                    key={category}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 标签 */}
          {book.tags && book.tags.length > 0 && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">标签</label>
              <div className="flex flex-wrap gap-2">
                {book.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 阅读日期 */}
          {book.finishedDate && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">阅读日期</label>
              <p className="text-sm text-gray-600">{book.finishedDate}</p>
            </div>
          )}

          {/* 书评 */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">书评</label>
            {book.review ? (
              <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
                {book.review}
              </p>
            ) : (
              <p className="text-sm text-gray-400 italic">暂无书评</p>
            )}
          </div>

          {/* 笔记 */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-medium text-gray-700">笔记</label>
              {!isAddingNote && (
                <button
                  type="button"
                  onClick={() => setIsAddingNote(true)}
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  + 添加笔记
                </button>
              )}
            </div>
            {isAddingNote && (
              <div className="mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                <textarea
                  value={newNoteContent}
                  onChange={(e) => setNewNoteContent(e.target.value)}
                  placeholder="写下笔记..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm resize-none"
                />
                <div className="flex gap-2 mt-2">
                  <button
                    type="button"
                    onClick={handleAddNote}
                    disabled={!newNoteContent.trim()}
                    className="px-3 py-1.5 bg-gray-900 text-white rounded-lg text-sm disabled:opacity-50"
                  >
                    保存
                  </button>
                  <button
                    type="button"
                    onClick={() => { setIsAddingNote(false); setNewNoteContent('') }}
                    className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-700"
                  >
                    取消
                  </button>
                </div>
              </div>
            )}
            <div className="space-y-3">
              {notes.length === 0 && !isAddingNote && (
                <p className="text-sm text-gray-400 italic">暂无笔记，点击「添加笔记」开始记录</p>
              )}
              {notes.map((note) => (
                <div
                  key={note.id}
                  className="p-3 bg-gray-50 rounded-lg border border-gray-200"
                >
                  {editingNoteId === note.id ? (
                    <>
                      <textarea
                        value={editingNoteContent}
                        onChange={(e) => setEditingNoteContent(e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm resize-none mb-2"
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={handleSaveEditNote}
                          className="px-3 py-1.5 bg-gray-900 text-white rounded-lg text-sm"
                        >
                          保存
                        </button>
                        <button
                          type="button"
                          onClick={handleCancelEditNote}
                          className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-700"
                        >
                          取消
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="text-sm text-gray-700 whitespace-pre-line">{note.content}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-gray-500">{formatNoteDate(note.createdAt)}</span>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleStartEditNote(note)}
                            className="text-xs text-gray-600 hover:text-gray-900"
                          >
                            编辑
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteNote(note.id)}
                            className="text-xs text-red-600 hover:text-red-700"
                          >
                            删除
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 编辑 / 删除 */}
          <div className="pt-4 border-t border-gray-200 flex gap-3">
            {onEdit && (
              <button
                onClick={() => { onEdit(book); onClose() }}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
              >
                编辑书籍
              </button>
            )}
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
            >
              删除书籍
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default BookDetail

import { useState, useEffect } from 'react'

export const getEmptyFormData = () => ({
  title: '',
  author: '',
  cover: '',
  status: 'want-to-read',
  categories: '',
  tags: '',
  rating: null,
  review: '',
  finishedDate: ''
})

export const bookToFormData = (book) => ({
  title: book.title || '',
  author: book.author || '',
  cover: book.cover || '',
  status: book.status || 'want-to-read',
  categories: Array.isArray(book.categories) ? book.categories.join(', ') : (book.categories || ''),
  tags: Array.isArray(book.tags) ? book.tags.join(', ') : (book.tags || ''),
  rating: book.rating ?? null,
  review: book.review || '',
  finishedDate: book.finishedDate || ''
})

const AddBookForm = ({ isOpen, onClose, onAdd, editingBook, onUpdate, initialFormData }) => {
  const isEditMode = Boolean(editingBook)
  // 由父组件传入的预填数据决定初始值，保证编辑时一定是书籍数据
  const [formData, setFormData] = useState(() =>
    initialFormData ? { ...initialFormData } : getEmptyFormData()
  )
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (isOpen) {
      setFormData(initialFormData ? { ...initialFormData } : getEmptyFormData())
      setErrors({})
    }
  }, [isOpen, editingBook?.id])

  if (!isOpen) return null

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // 清除该字段的错误
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // 验证必填字段
    const newErrors = {}
    if (!formData.title.trim()) {
      newErrors.title = '书名不能为空'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // 处理分类和标签（逗号分隔）
    const categories = formData.categories
      ? formData.categories.split(',').map(c => c.trim()).filter(c => c)
      : []
    
    const tags = formData.tags
      ? formData.tags.split(',').map(t => t.trim()).filter(t => t)
      : []

    const payload = {
      title: formData.title.trim(),
      author: formData.author.trim() || null,
      cover: formData.cover.trim() || null,
      status: formData.status,
      categories: categories.length > 0 ? categories : null,
      tags: tags.length > 0 ? tags : null,
      rating: formData.rating ? parseInt(formData.rating) : null,
      review: formData.review.trim() || null,
      finishedDate: formData.finishedDate || null
    }

    if (isEditMode && editingBook && onUpdate) {
      onUpdate(editingBook.id, payload)
    } else {
      onAdd({ ...payload, id: Date.now().toString() })
    }
    
    setFormData(getEmptyFormData())
    setErrors({})
    onClose()
  }

  const handleCancel = () => {
    setFormData(getEmptyFormData())
    setErrors({})
    onClose()
  }

  return (
    <>
      {/* 遮罩层 */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={handleCancel}
      />

      {/* 表单弹窗 */}
      <div className="fixed right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl z-50 overflow-y-auto">
        <div className="p-6">
          {/* 头部 */}
          <div className="flex items-start justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">
              {isEditMode ? '编辑书籍' : '新增书籍'}
            </h2>
            <button
              onClick={handleCancel}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 书名 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                书名 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 ${
                  errors.title ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="请输入书名"
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-500">{errors.title}</p>
              )}
            </div>

            {/* 作者 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">作者</label>
              <input
                type="text"
                value={formData.author}
                onChange={(e) => handleChange('author', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                placeholder="请输入作者"
              />
            </div>

            {/* 封面图片URL */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">封面图片URL</label>
              <input
                type="url"
                value={formData.cover}
                onChange={(e) => handleChange('cover', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                placeholder="https://example.com/book-cover.jpg"
              />
              <p className="mt-1 text-xs text-gray-500">留空将使用默认占位图</p>
            </div>

            {/* 状态 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">状态</label>
              <div className="flex gap-2">
                {[
                  { value: 'want-to-read', label: '想读' },
                  { value: 'reading', label: '在读' },
                  { value: 'finished', label: '已读' }
                ].map(status => (
                  <button
                    key={status.value}
                    type="button"
                    onClick={() => handleChange('status', status.value)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      formData.status === status.value
                        ? 'bg-gray-900 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {status.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 分类 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">分类</label>
              <input
                type="text"
                value={formData.categories}
                onChange={(e) => handleChange('categories', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                placeholder="用逗号分隔，如：小说, 心理学"
              />
              <p className="mt-1 text-xs text-gray-500">多个分类用逗号分隔</p>
            </div>

            {/* 标签 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">标签</label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) => handleChange('tags', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                placeholder="用逗号分隔，如：AI, 思维方式, 教育"
              />
              <p className="mt-1 text-xs text-gray-500">多个标签用逗号分隔</p>
            </div>

            {/* 评分 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">评分</label>
              <select
                value={formData.rating || ''}
                onChange={(e) => handleChange('rating', e.target.value || null)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
              >
                <option value="">未评分</option>
                <option value="1">1 星</option>
                <option value="2">2 星</option>
                <option value="3">3 星</option>
                <option value="4">4 星</option>
                <option value="5">5 星</option>
              </select>
            </div>

            {/* 阅读日期 */}
            {formData.status === 'finished' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">阅读日期</label>
                <input
                  type="date"
                  value={formData.finishedDate}
                  onChange={(e) => handleChange('finishedDate', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
            )}

            {/* 书评 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">书评</label>
              <textarea
                value={formData.review}
                onChange={(e) => handleChange('review', e.target.value)}
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
                placeholder="写下你的书评..."
              />
            </div>

            {/* 按钮 */}
            <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={handleCancel}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium"
              >
                {isEditMode ? '保存修改' : '添加书籍'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default AddBookForm

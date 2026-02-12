import { supabase, isSupabaseConfigured } from '../lib/supabase'

/** 检测 Supabase 连接，返回 { ok, message, debug } 便于界面提示 */
export async function checkSupabaseConnection() {
  const url = import.meta.env.VITE_SUPABASE_URL
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY
  const debug = `诊断: URL=${url ? '已设置' : '未设置'} Key=${key ? `已设置(长度${String(key).length})` : '未设置'}`

  if (!isSupabaseConfigured()) {
    if (!url || !key) return { ok: false, message: '未配置：请在 .env 中填写 VITE_SUPABASE_URL 和 VITE_SUPABASE_ANON_KEY', debug }
    if (key === 'your_anon_key_here' || key.length <= 20) return { ok: false, message: '请将 .env 中的 VITE_SUPABASE_ANON_KEY 替换为 Supabase 控制台中的 anon key（当前 Key 长度不足，说明 .env 未被加载或未重启 dev 服务器）', debug }
    return { ok: false, message: 'Supabase 未就绪', debug }
  }
  const { data, error } = await supabase.from('books').select('id').limit(1)
  if (error) {
    const msg = error.message || String(error)
    if (msg.includes('relation') && msg.includes('does not exist')) return { ok: false, message: '表不存在：请在 Supabase SQL Editor 中执行 supabase/schema.sql 创建 books 表', debug }
    if (msg.includes('permission') || msg.includes('policy') || msg.includes('RLS')) return { ok: false, message: '权限不足：请确认 schema.sql 中的 RLS 策略已执行', debug }
    return { ok: false, message: `连接失败: ${msg}`, debug }
  }
  return { ok: true, message: '已连接 Supabase', debug }
}

function rowToBook(row) {
  if (!row) return null
  return {
    id: row.id,
    title: row.title,
    author: row.author ?? null,
    cover: row.cover ?? null,
    status: row.status ?? 'want-to-read',
    categories: row.categories ?? null,
    tags: row.tags ?? null,
    rating: row.rating ?? null,
    review: row.review ?? null,
    finishedDate: row.finished_date ?? null,
    notes: Array.isArray(row.notes) ? row.notes : []
  }
}

function bookToRow(book) {
  return {
    id: book.id,
    title: book.title,
    author: book.author ?? null,
    cover: book.cover ?? null,
    status: book.status ?? 'want-to-read',
    categories: book.categories ?? [],
    tags: book.tags ?? [],
    rating: book.rating ?? null,
    review: book.review ?? null,
    finished_date: book.finishedDate ?? null,
    notes: book.notes ?? []
  }
}

export async function fetchBooksFromSupabase() {
  if (!isSupabaseConfigured()) return null
  const { data, error } = await supabase.from('books').select('*').order('created_at', { ascending: true })
  if (error) {
    console.error('Supabase fetch books error:', error)
    return null
  }
  return (data || []).map(rowToBook)
}

export async function insertBookToSupabase(book) {
  if (!isSupabaseConfigured()) return false
  const row = bookToRow(book)
  const { error } = await supabase.from('books').insert(row)
  if (error) {
    console.error('Supabase insert book error:', error)
    return false
  }
  return true
}

const APP_TO_DB = {
  title: 'title',
  author: 'author',
  cover: 'cover',
  status: 'status',
  categories: 'categories',
  tags: 'tags',
  rating: 'rating',
  review: 'review',
  finishedDate: 'finished_date',
  notes: 'notes'
}

export async function updateBookInSupabase(bookId, updates) {
  if (!isSupabaseConfigured()) return false
  const row = {}
  for (const [k, v] of Object.entries(updates)) {
    const col = APP_TO_DB[k]
    if (col) row[col] = v
  }
  if (Object.keys(row).length === 0) return true
  const { error } = await supabase.from('books').update(row).eq('id', bookId)
  if (error) {
    console.error('Supabase update book error:', error)
    return false
  }
  return true
}

export async function deleteBookFromSupabase(bookId) {
  if (!isSupabaseConfigured()) return false
  const { error } = await supabase.from('books').delete().eq('id', bookId)
  if (error) {
    console.error('Supabase delete book error:', error)
    return false
  }
  return true
}

export { isSupabaseConfigured }

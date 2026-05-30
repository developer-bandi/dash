import React, { useEffect, useState } from 'react'
import Button from '@/ui'
import { Input, Textarea } from '@/ui'
import { trpcBasicClient } from '@/utils/trpc'
import { useAuth } from '@/auth'

type PostItem = {
  id: string
  title: string
  content: string
  board?: string
  views: number
  createdAt: string
}

const Page = () => {
  const { user } = useAuth()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize] = useState(10)
  const [items, setItems] = useState<PostItem[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)

  const [editingId, setEditingId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')

  async function fetchList() {
    if (!user) return
    setLoading(true)
    try {
      const res = await trpcBasicClient.community.list.query({
        search: search || undefined,
        authorId: user.id,
        page,
        pageSize,
      })
      setItems(res.items)
      setTotal(res.total)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchList()
  }, [page])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setPage(1)
    fetchList()
  }

  const startEdit = (p: PostItem) => {
    setEditingId(p.id)
    setEditTitle(p.title)
    setEditContent(p.content)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditTitle('')
    setEditContent('')
  }

  const saveEdit = async (id: string) => {
    try {
      await trpcBasicClient.community.update.mutate({ id, title: editTitle, content: editContent })
      cancelEdit()
      fetchList()
    } catch (err) {
      console.error(err)
      alert('수정 중 오류가 발생했습니다.')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('정말 삭제하시겠습니까?')) return
    try {
      await trpcBasicClient.community.delete.mutate({ id })
      fetchList()
    } catch (err) {
      console.error(err)
      alert('삭제 중 오류가 발생했습니다.')
    }
  }

  const totalPages = Math.max(1, Math.ceil(total / pageSize))

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">내가 쓴 글</h1>

      <form onSubmit={handleSearch} className="flex gap-2 mb-4">
        <input
          className="flex-1 border rounded px-3 py-2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="검색어를 입력하세요"
        />
        <Button type="submit">검색</Button>
      </form>

      {loading ? (
        <div>로딩중...</div>
      ) : (
        <ul className="space-y-4">
          {items.map((p) => (
            <li key={p.id} className="p-4 border rounded">
              {editingId === p.id ? (
                <div>
                  <input
                    className="w-full border rounded px-2 py-1 mb-2"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                  />
                  <Textarea
                    className="w-full mb-2"
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    rows={6}
                  />
                  <div className="flex gap-2">
                    <Button onClick={() => saveEdit(p.id)}>저장</Button>
                    <Button variant="ghost" onClick={cancelEdit}>취소</Button>
                  </div>
                </div>
              ) : (
                <div>
                  <h2 className="text-lg font-semibold">{p.title}</h2>
                  <div className="text-sm text-muted-foreground">
                    [{p.board ?? 'GENERAL'}] 조회수: {p.views} • 작성일:{' '}
                    {new Date(p.createdAt).toLocaleString()}
                  </div>
                  <p
                    className="mt-2 line-clamp-3 text-sm text-foreground/90"
                    dangerouslySetInnerHTML={{ __html: p.content }}
                  />
                  <div className="mt-2 flex gap-2">
                    <Button size="sm" onClick={() => startEdit(p)}>수정</Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(p.id)}>삭제</Button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      <div className="flex items-center justify-between mt-6">
        <div>
          <Button onClick={() => setPage((s) => Math.max(1, s - 1))} disabled={page <= 1}>
            이전
          </Button>
          <span className="mx-2">{page} / {totalPages}</span>
          <Button onClick={() => setPage((s) => Math.min(totalPages, s + 1))} disabled={page >= totalPages}>
            다음
          </Button>
        </div>
        <div className="text-sm text-muted-foreground">총 {total}개</div>
      </div>
    </div>
  )
}

export default Page

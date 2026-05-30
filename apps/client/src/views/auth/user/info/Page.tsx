import React from 'react'
import { useAuth } from '@/auth'
import Button from '@/ui'
import { useNavigate } from '@tanstack/react-router'

const Page = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        로그인 후에 내 정보를 확인할 수 있습니다.
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">내 정보</h1>

      <dl className="grid grid-cols-1 gap-4">
        <div>
          <dt className="text-sm text-muted-foreground">사용자명</dt>
          <dd className="font-medium">{user.username}</dd>
        </div>

        <div>
          <dt className="text-sm text-muted-foreground">이메일</dt>
          <dd className="font-medium">{user.email}</dd>
        </div>

        <div>
          <dt className="text-sm text-muted-foreground">회원 ID</dt>
          <dd className="font-medium">{user.id}</dd>
        </div>
      </dl>

      <div className="mt-6 flex gap-2">
        <Button onClick={() => navigate({ to: '/me/post' })}>내 글 보기</Button>
        <Button variant="ghost" onClick={() => navigate({ to: '/me/edit' })}>
          정보 수정
        </Button>
        <Button
          variant="destructive"
          onClick={async () => {
            try {
              await logout()
              navigate({ to: '/' })
            } catch (err) {
              console.error(err)
            }
          }}
        >
          로그아웃
        </Button>
      </div>
    </div>
  )
}

export default Page

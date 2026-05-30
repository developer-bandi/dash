import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/ui/dropdown-menu'
import { useAuth } from '@/auth'
import { useNavigate } from '@tanstack/react-router'
import Button from '@/ui'
import { UserRound } from 'lucide-react'
import { BookTextIcon, LogOutIcon, UserIcon } from 'lucide-react'

const User = () => {
  const { logout } = useAuth()
  const navigate = useNavigate()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-lg" className="rounded-full">
          <UserRound />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => navigate({ to: '/user/info' })}>
          <UserIcon />내 정보
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => navigate({ to: '/user/post' })}>
          <BookTextIcon />내 작성글
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onClick={async () => {
            try {
              await logout()
            } catch (err) {
              toast.error(
                '서버 에러가 발생하였습니다. \n지속적으로 발생할경우 고객센터로 문의해주세요',
              )
              return
            }

            try {
              await navigate({ to: '/login', replace: true })
            } catch (err) {
              console.error('navigate error', err)
              return
            }
          }}
        >
          <LogOutIcon />
          로그아웃
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default User

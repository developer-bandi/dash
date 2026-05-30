import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/ui/dropdown-menu'
import { useAuth } from '@/auth'
import { Link } from '@tanstack/react-router'
import Button from '@/ui'
import { UserRound } from 'lucide-react'
import { BookTextIcon, LogOutIcon, UserIcon } from 'lucide-react'

const User = () => {
  const { logout } = useAuth()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-lg" className="rounded-full">
          <UserRound />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem>
          <Link to="/user/info" className="flex items-center gap-2">
            <UserIcon />내 정보
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Link to="/user/post" className="flex items-center gap-2">
            <BookTextIcon />내 작성글
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={() => void logout()}>
          <LogOutIcon />
          로그아웃
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default User

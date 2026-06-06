import { Separator } from '@/ui/Separator/Separator'
import { Link } from '@tanstack/react-router'

const Footer = () => {
  return (
    <div className="flex gap-4 justify-center">
      <Link to="/register">회원가입</Link>
      <Separator orientation="vertical" />
      <Link to="/find-password">비밀번호 찾기</Link>
    </div>
  )
}

export default Footer

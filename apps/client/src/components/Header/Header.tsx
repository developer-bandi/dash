import Logo from './components/Logo'
import User from './components/User'
import { useAuth } from '@/auth'

const Header = () => {
  const { isAuth } = useAuth()

  return (
    <header className="py-5 px-12 text-sm text-center border-b flex justify-between items-center">
      <Logo />
      {isAuth && <User />}
    </header>
  )
}

export default Header

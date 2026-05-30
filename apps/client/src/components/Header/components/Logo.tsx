import { useNavigate } from '@tanstack/react-router'

const Logo = () => {
  const navigate = useNavigate()

  return (
    <div
      className="text-2xl font-bold text-primary cursor-pointer"
      onClick={() => navigate({ to: '/' })}
    >
      DASH
    </div>
  )
}

export default Logo

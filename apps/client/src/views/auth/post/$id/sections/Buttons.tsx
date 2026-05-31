import Button from '@/ui/Button/Button'
import mergeClassnames from '@/utils/mergeClassnames'
import { Heart } from 'lucide-react'
import useToggleLike from '../hooks/useToggleLike'

const Buttons = () => {
  const { liked, likeCount, toggle: toggleLike } = useToggleLike()

  return (
    <div className="flex gap-2 mb-6 justify-center">
      <Button
        onClick={toggleLike}
        variant="outline"
        aria-label={liked ? '좋아요 취소' : '좋아요'}
        aria-pressed={liked}
        className="gap-1.5"
      >
        <Heart
          className={mergeClassnames(
            'size-4',
            liked && 'fill-red-500 text-red-500',
          )}
        />
        <span>{likeCount}</span>
      </Button>
    </div>
  )
}

export default Buttons

import { Link } from '@tanstack/react-router'
import mergeClassnames from '@/utils/mergeClassnames'

const linkClassName =
  'text-muted-foreground hover:text-foreground transition-colors'

const activeLinkClassName = 'text-primary font-semibold'

const Navigation = () => {
  return (
    <nav className="flex items-center gap-6">
      <Link
        to="/post/list"
        className={linkClassName}
        activeProps={{
          className: mergeClassnames(linkClassName, activeLinkClassName),
          'aria-current': 'page',
        }}
        activeOptions={{ includeSearch: false }}
      >
        글목록
      </Link>
      <Link
        to="/post/create"
        className={linkClassName}
        activeProps={{
          className: mergeClassnames(linkClassName, activeLinkClassName),
          'aria-current': 'page',
        }}
      >
        글작성
      </Link>
    </nav>
  )
}

export default Navigation

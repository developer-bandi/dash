import ErrorBoundary from '@/components/ErrorBoundary/ErrorBoundary'
import Suspense from '@/components/Suspense/Suspense'
import Content from './sections/Content'
import Buttons from './sections/Buttons'
import Comment from './sections/Comment'
import useIncrementView from './hooks/useIncrementView'

const Page = () => {
  useIncrementView()

  return (
    <div className="max-w-3xl mx-auto py-8">
      <ErrorBoundary
        fallback={
          <p className="py-12 text-center text-muted-foreground">
            게시글을 불러오는 중 오류가 발생했습니다.
          </p>
        }
      >
        <Suspense>
          <Content />
          <Buttons />
          <Comment />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default Page

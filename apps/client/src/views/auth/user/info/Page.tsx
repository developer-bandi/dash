import ErrorBoundary from '@/components/ErrorBoundary/ErrorBoundary'
import Suspense from '@/components/Suspense/Suspense'
import Title from '@/ui/Typography/Title'
import ProfileInfo from './sections/ProfileInfo'

const Page = () => {
  return (
    <ErrorBoundary
      fallback={
        <p className="py-12 text-center text-muted-foreground">
          프로필 정보를 불러오는 중 오류가 발생했습니다.
        </p>
      }
    >
      <Suspense>
        <div className="max-w-3xl mx-auto py-8 flex flex-col gap-6">
          <Title level={2}>내 정보</Title>
          <ProfileInfo />
        </div>
      </Suspense>
    </ErrorBoundary>
  )
}

export default Page

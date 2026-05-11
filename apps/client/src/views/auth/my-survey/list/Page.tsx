import { Link } from "@tanstack/react-router"
import { useQuery } from "@tanstack/react-query"
import { trpcQueryClient } from "@/utils/trpc"

const Page = () => {
    const { data: forms, isLoading, isError } = useQuery(
        trpcQueryClient.form.listMine.queryOptions()
    )

    return (
        <div className='p-8'>
            <div className='flex justify-between items-center mb-6'>
                <h2 className='text-2xl font-bold'>내 설문 목록</h2>
                <Link to='/my-survey/create'>설문 만들기</Link>
            </div>

            {isLoading && <p>불러오는 중...</p>}
            {isError && <p>설문 목록을 불러오는데 실패했습니다.</p>}
            {forms && forms.length === 0 && (
                <p className='text-gray-500'>아직 만든 설문이 없습니다.</p>
            )}
            {forms && forms.length > 0 && (
                <ul className='flex flex-col gap-3'>
                    {forms.map((form) => (
                        <li key={form.id} className='border rounded-lg p-4'>
                            <p className='font-semibold'>{form.title}</p>
                            {form.description && (
                                <p className='text-sm text-gray-500 mt-1'>{form.description}</p>
                            )}
                            <div className='text-xs text-gray-400 mt-2 flex gap-4'>
                                <span>섹션 {form._count.sections}개</span>
                                <span>응답 {form._count.responses}개</span>
                                <span>{form.isPublished ? '공개' : '비공개'}</span>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default Page
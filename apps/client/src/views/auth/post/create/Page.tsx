import { zodRequiredString } from '@/utils/zod'
import useGetCategories from './hooks/useGetCategories'
import useCreatePostForm from './hooks/useCreatePostForm'

const Page = () => {
  const { items } = useGetCategories()
  const form = useCreatePostForm()

  return (
    <div className="min-h-screen">
      <h1 className="sr-only">게시글 작성</h1>
      <form.AppForm>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit().catch(console.error)
          }}
          className="min-h-screen flex flex-col max-w-[720px] w-full mx-auto"
        >
          <div className="p-4 w-full">
            <form.AppField
              name="category"
              validators={{ onChange: zodRequiredString('카테고리') }}
              children={(field) => (
                <field.SelectField
                  label="카테고리"
                  placeholder="카테고리를 선택하세요"
                  items={items}
                />
              )}
            />
          </div>

          <div className="p-4 w-full">
            <form.AppField
              name="title"
              validators={{ onChange: zodRequiredString('제목') }}
              children={(field) => (
                <field.InputField
                  label="제목"
                  placeholder="제목을 입력하세요"
                  size="l"
                />
              )}
            />
          </div>

          <div className="flex-1 p-4 w-full">
            <form.AppField
              name="content"
              validators={{ onChange: zodRequiredString('내용') }}
              children={(field) => (
                <field.TextareaField
                  label="내용"
                  placeholder="내용을 입력하세요"
                  className="w-full min-h-[300px] overflow-auto"
                  style={{ maxHeight: 'calc(100vh - 220px)' }}
                />
              )}
            />
          </div>

          <div className="fixed left-1/2 transform -translate-x-1/2 bottom-6 w-full max-w-[720px] px-6">
            <div className="w-full flex justify-end">
              <form.SubmitButton label="올리기" />
            </div>
          </div>
        </form>
      </form.AppForm>
    </div>
  )
}

export default Page

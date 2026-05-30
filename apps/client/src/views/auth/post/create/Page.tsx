import React from 'react'
import Button from '@/ui'
import { Input, Textarea } from '@/ui'
import { trpcBasicClient } from '@/utils/trpc'
import { useNavigate } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { useAppForm } from '@/form'
import { zodRequiredString } from '@/utils/zod'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/ui/select'

const Page = () => {
  const navigate = useNavigate()

  const form = useAppForm({
    defaultValues: { title: '', content: '', board: '' },
    onSubmit: async ({ value, form }) => {
      try {
        const post = await trpcBasicClient.community.create.mutate({
          title: value.title.trim(),
          content: value.content.trim(),
          isDraft: false,
          board: value.board || undefined,
        })
        try {
          navigate({ to: `/post/${post.id}` })
        } catch {}
      } catch (err: any) {
        console.error(err)
        // bubble error to user
        alert(err?.message ?? '등록 중 오류가 발생했습니다.')
      }
    },
  })

  const [boards, setBoards] = React.useState<
    { id: string; key: string; label: string }[]
  >([])

  React.useEffect(() => {
    trpcBasicClient.community.boards
      .query()
      .then((b) => {
        setBoards(b)
        if (b && b.length && !form.getValues().board)
          form.setValue('board', b[0].id)
      })
      .catch(console.error)
  }, [])

  return (
    <div className="min-h-screen">
      <h1 className="sr-only">게시글 작성</h1>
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
            name="board"
            validators={{ onChange: zodRequiredString('게시판') }}
            children={(field) => (
              <field.SelectField
                placeholder="게시판을 선택하세요"
                items={boards.map((b) => ({ value: b.id, label: b.label }))}
              />
            )}
          />
        </div>

        <div className="p-4 w-full">
          <form.Field
            name="title"
            validators={{ onChange: zodRequiredString('제목') }}
            children={(field) => (
              <Input
                id={field.name}
                name={field.name}
                placeholder="제목을 입력하세요"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                size="l"
              />
            )}
          />
        </div>

        <div className="flex-1 p-4 w-full">
          <form.Field
            name="content"
            validators={{ onChange: zodRequiredString('내용') }}
            children={(field) => (
              <Textarea
                id={field.name}
                name={field.name}
                placeholder="내용을 입력하세요"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full min-h-[300px] overflow-auto"
                style={{ maxHeight: 'calc(100vh - 220px)' }}
              />
            )}
          />
        </div>

        <div className="fixed left-1/2 transform -translate-x-1/2 bottom-6 w-full max-w-[720px] px-6">
          <div className="w-full flex justify-end">
            <Button type="submit">올리기</Button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default Page

import Button from '@/ui/Button/Button'
import useGetCategories from '../hooks/useGetCategories'
import useSearch from '../hooks/useSearch'
import { FieldGroup, FieldSet } from '@/ui/field'

const Search = () => {
  const form = useSearch()
  const { data: categories } = useGetCategories()

  return (
    <FieldSet disabled={form.state.isSubmitting}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
        className="flex flex-col gap-3"
      >
        <FieldGroup className="flex flex-row gap-2 mb-4">
          <form.AppField
            name="category"
            children={(field) => (
              <field.SelectField
                placeholder="게시판을 선택하세요"
                items={
                  categories?.map((category) => ({
                    value: category.id,
                    label: category.label,
                  })) ?? []
                }
              />
            )}
          />
          <form.AppField
            name="keyword"
            children={(field) => (
              <field.InputField placeholder="이메일을 입력하세요" />
            )}
          />
          <Button type="submit">검색</Button>
        </FieldGroup>
      </form>
    </FieldSet>
  )
}

export default Search

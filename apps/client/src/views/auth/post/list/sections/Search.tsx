import useChangeKeyword from '../hooks/useChangeKeyword'
import { FieldGroup, FieldSet } from '@/ui/Field/Field'
import { SearchIcon } from 'lucide-react'

const Search = () => {
  const form = useChangeKeyword()

  return (
    <FieldSet>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          void form.handleSubmit()
        }}
      >
        <FieldGroup className="flex flex-row gap-2 mb-4">
          <form.AppField
            name="keyword"
            children={(field) => (
              <field.InputFieldWithIconButton
                placeholder="제목 / 내용 키워드를 입력하세요"
                buttonAriaLabel="검색"
                icon={<SearchIcon aria-hidden />}
                onClickButton={() => void form.handleSubmit()}
              />
            )}
          />
        </FieldGroup>
      </form>
    </FieldSet>
  )
}

export default Search

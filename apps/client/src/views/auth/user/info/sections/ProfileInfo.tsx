import useProfile from '../hooks/useProfile'
import useUpdateProfile from '../hooks/useUpdateProfile'
import { useAppForm } from '@/form'
import { zodRequiredValidNickname } from '@/utils/zod'
import { Spinner } from '@/ui/spinner'

const ProfileInfo = () => {
  const { data: profile, isPending } = useProfile()
  const updateProfile = useUpdateProfile()

  const form = useAppForm({
    defaultValues: {
      nickname: profile?.nickname ?? '',
    },
    onSubmit: ({ value }) => {
      return updateProfile.mutateAsync({ nickname: value.nickname })
    },
  })

  if (isPending) {
    return (
      <div className="flex justify-center py-12">
        <Spinner className="size-8" />
      </div>
    )
  }

  if (!profile) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        프로필 정보를 불러올 수 없습니다.
      </p>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-sm text-muted-foreground">이메일</span>
        <span>{profile.email}</span>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm text-muted-foreground">가입일</span>
        <span>{new Date(profile.createdAt).toLocaleDateString()}</span>
      </div>

      <form.AppForm>
        <form.AppField
          name="nickname"
          validators={{
            onChange: zodRequiredValidNickname(),
          }}
          children={(field) => (
            <field.TextFieldWithTextButton
              label="닉네임"
              placeholder="닉네임을 입력하세요"
              buttonLabel="수정"
              onClickButton={() => void form.handleSubmit()}
            />
          )}
        />
      </form.AppForm>
    </div>
  )
}

export default ProfileInfo

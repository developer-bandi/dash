import useProfile from '../hooks/useProfile'

const ProfileInfo = () => {
  const { data: profile } = useProfile()

  if (!profile) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        프로필 정보를 찾을 수 없습니다.
      </p>
    )
  }

  const fields = [
    { label: '이메일', value: profile.email },
    { label: '가입일', value: profile.createdAt },
    { label: '닉네임', value: profile.nickname },
  ]

  return (
    <div className="flex flex-col gap-6">
      {fields.map((field) => (
        <div key={field.label} className="flex flex-col gap-2">
          <span className="text-sm text-muted-foreground">{field.label}</span>
          <span>{field.value}</span>
        </div>
      ))}
    </div>
  )
}

export default ProfileInfo

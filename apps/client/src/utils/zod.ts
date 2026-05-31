import { z } from 'zod'
import { josa } from 'es-hangul'

export const zodRequiredString = (keyword: string) =>
  z
    .string()
    .trim()
    .min(1, `${josa(keyword, '은/는')} 필수 값입니다.`)

export const zodValidEmail = (message?: string) =>
  z.string().email(message || '유효하지 않은 이메일 입니다.')

export const zodRequiredValidEmail = (message?: string) =>
  zodRequiredString('이메일').pipe(zodValidEmail(message))

export const zodRequiredValidLength = (keyword: string, length: number) =>
  zodRequiredString(keyword).pipe(
    z.string().length(length, `${keyword}는 ${length}자리 입니다.`),
  )

export const zodValidNickname = () =>
  z
    .string()
    .trim()
    .min(1, '닉네임은 필수 값입니다.')
    .max(9, '닉네임은 10자 미만이어야 합니다.')
    .regex(
      /^[a-zA-Z0-9가-힣_]+$/,
      '닉네임은 한글, 영문, 숫자, 밑줄(_)만 사용할 수 있습니다.',
    )

export const zodRequiredValidNickname = () =>
  zodRequiredString('닉네임').pipe(zodValidNickname())

export const zodValidPassword = () =>
  z
    .string()
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,16}$/,
      '8~16자의 영문 대/소문자, 숫자, 특수문자를 사용해 주세요.',
    )

export const zodRequiredValidPassword = () =>
  zodRequiredString('비밀번호').pipe(zodValidPassword())

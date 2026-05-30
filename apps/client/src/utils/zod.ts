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

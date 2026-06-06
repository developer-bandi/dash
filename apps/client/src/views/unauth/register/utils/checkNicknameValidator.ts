import { z } from 'zod'
import { trpcBasicClient } from '@/utils/trpc'
import { zodRequiredValidNickname } from '@/utils/zod'
import { isTRPCClientError } from '@trpc/client'

export const checkNicknameValidator = z
  .string()
  .superRefine(async (value, ctx) => {
    const parsed = zodRequiredValidNickname().safeParse(value)
    if (!parsed.success) return

    try {
      const result = await trpcBasicClient.auth.checkNickname.query({
        nickname: value,
      })

      if (result.isDuplicate) {
        ctx.addIssue({
          code: 'custom',
          message: '이미 사용 중인 닉네임입니다.',
        })
      }
    } catch (error) {
      const requestId = isTRPCClientError(error)
        ? (error.data as { requestId?: string } | undefined)?.requestId
        : undefined

      ctx.addIssue({
        code: 'custom',
        message: requestId
          ? `닉네임 확인에 실패했습니다. 잠시 후 다시 시도하거나, 문제가 지속되면 고객센터로 문의해 주세요.\n(문의 코드: ${requestId})`
          : '닉네임 확인에 실패했습니다. 잠시 후 다시 시도하거나, 문제가 지속되면 고객센터로 문의해 주세요.',
      })
    }
  })

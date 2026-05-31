import { z } from 'zod'
import { router, publicProcedure, protectedProcedure } from '../trpc/index.js'
import {
  hashPassword,
  comparePassword,
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  generateVerificationCode,
} from '../services/auth.service.js'
import { sendVerificationEmail } from '../services/email.service.js'
import { Errors } from '../utils/errors.js'

const nicknameSchema = z
  .string()
  .trim()
  .min(1, '닉네임은 필수 값입니다.')
  .max(9, '닉네임은 10자 미만이어야 합니다.')
  .regex(
    /^[a-zA-Z0-9가-힣_]+$/,
    '닉네임은 한글, 영문, 숫자, 밑줄(_)만 사용할 수 있습니다.',
  )

export const authRouter = router({
  // ── 이메일 중복 확인 ──
  checkEmail: publicProcedure
    .input(
      z.object({
        email: z.string().email('유효한 이메일을 입력해주세요.'),
      }),
    )
    .query(async ({ ctx, input }) => {
      const existing = await ctx.prisma.user.findUnique({
        where: { email: input.email },
        select: { id: true },
      })

      return { isDuplicate: !!existing }
    }),

  // ── 닉네임 중복 확인 ──
  checkNickname: publicProcedure
    .input(
      z.object({
        nickname: nicknameSchema,
      }),
    )
    .query(async ({ ctx, input }) => {
      const existing = await ctx.prisma.user.findUnique({
        where: { nickname: input.nickname },
        select: { id: true },
      })

      return { isDuplicate: !!existing }
    }),

  // ── 이메일 인증 발송 (가입 전) ──
  requestEmailVerification: publicProcedure
    .input(
      z.object({ email: z.string().email('유효한 이메일을 입력해주세요.') }),
    )
    .mutation(async ({ ctx, input }) => {
      // 1. 이미 가입된 회원인지 확인
      const existingUser = await ctx.prisma.user.findUnique({
        where: { email: input.email },
      })
      if (existingUser) {
        throw Errors.emailAlreadyRegistered()
      }

      // 2. 인증 번호 생성 및 이메일 발송 (upsert)
      const code = generateVerificationCode()
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000) // 10분

      await ctx.prisma.emailVerification.upsert({
        where: { email: input.email },
        update: { code, expiresAt, isVerified: false },
        create: { email: input.email, code, expiresAt, isVerified: false },
      })

      console.log(`[Dev] 인증 번호: ${code}`)

      try {
        await sendVerificationEmail(input.email, code)
      } catch (error) {
        console.error('[Email] Failed to send verification email:', error)
        throw Errors.emailSendFailed()
      }

      return { success: true, message: '인증 번호가 발송되었습니다.' }
    }),

  // ── 이메일 인증 발송 (비밀번호 찾기) ──
  requestPasswordResetVerification: publicProcedure
    .input(
      z.object({ email: z.string().email('유효한 이메일을 입력해주세요.') }),
    )
    .mutation(async ({ ctx, input }) => {
      const existingUser = await ctx.prisma.user.findUnique({
        where: { email: input.email },
      })
      if (!existingUser) {
        throw Errors.userNotFound()
      }

      const code = generateVerificationCode()
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000)

      await ctx.prisma.emailVerification.upsert({
        where: { email: input.email },
        update: { code, expiresAt, isVerified: false },
        create: { email: input.email, code, expiresAt, isVerified: false },
      })

      console.log(`[Dev] 인증 번호: ${code}`)

      try {
        await sendVerificationEmail(input.email, code)
      } catch (error) {
        console.error('[Email] Failed to send verification email:', error)
        throw Errors.emailSendFailed()
      }

      return { success: true, message: '인증 번호가 발송되었습니다.' }
    }),

  // ── 이메일 인증 확인 (가입 전) ──
  confirmEmailVerification: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        code: z.string().length(6, '인증 번호는 6자리여야 합니다.'),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const verification = await ctx.prisma.emailVerification.findUnique({
        where: { email: input.email },
      })

      if (!verification) {
        throw Errors.verificationNotFound()
      }
      if (verification.isVerified) {
        throw Errors.alreadyVerified()
      }
      if (!verification.code || verification.code !== input.code) {
        throw Errors.verificationCodeMismatch()
      }
      if (!verification.expiresAt || verification.expiresAt < new Date()) {
        throw Errors.verificationCodeExpired()
      }

      await ctx.prisma.emailVerification.update({
        where: { email: input.email },
        data: { isVerified: true, code: null, expiresAt: null },
      })

      return { success: true, message: '이메일 인증이 완료되었습니다.' }
    }),

  // ── 회원가입 ──
  register: publicProcedure
    .input(
      z.object({
        email: z.string().email('유효한 이메일을 입력해주세요.'),
        nickname: nicknameSchema,
        password: z
          .string()
          .min(8, '비밀번호는 8자 이상이어야 합니다.')
          .max(100),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const existing = await ctx.prisma.user.findUnique({
        where: { email: input.email },
      })

      if (existing) {
        throw Errors.conflict('이미 사용 중인 이메일입니다.')
      }

      const existingNickname = await ctx.prisma.user.findUnique({
        where: { nickname: input.nickname },
      })

      if (existingNickname) {
        throw Errors.conflict('이미 사용 중인 닉네임입니다.')
      }

      // 이메일 인증 여부 검증
      const verification = await ctx.prisma.emailVerification.findUnique({
        where: { email: input.email },
      })

      if (!verification || !verification.isVerified) {
        throw Errors.badRequest('이메일 인증이 완료되지 않았습니다.')
      }

      const hashedPassword = await hashPassword(input.password)
      const user = await ctx.prisma.user.create({
        data: {
          email: input.email,
          nickname: input.nickname,
          password: hashedPassword,
        },
        select: { id: true, email: true, nickname: true, createdAt: true },
      })

      // 가입 완료 후 EmailVerification 레코드 삭제
      await ctx.prisma.emailVerification
        .delete({
          where: { email: input.email },
        })
        .catch(() => {})

      const accessToken = generateAccessToken(user.id)
      const refreshToken = generateRefreshToken(user.id)

      ctx.res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      })

      return {
        accessToken,
        user: {
          id: user.id,
          email: user.email,
          nickname: user.nickname,
        },
        message: '회원가입이 완료되었습니다.',
      }
    }),

  // ── 로그인 ──
  login: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        password: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const user = await ctx.prisma.user.findUnique({
        where: { email: input.email },
      })

      if (!user) {
        throw Errors.invalidCredentials()
      }

      const isValid = await comparePassword(input.password, user.password)

      if (!isValid) {
        throw Errors.invalidCredentials()
      }

      const accessToken = generateAccessToken(user.id)
      const refreshToken = generateRefreshToken(user.id)

      ctx.res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      })

      return {
        accessToken,
        user: {
          id: user.id,
          email: user.email,
          nickname: user.nickname,
        },
      }
    }),

  // ── 비밀번호 재설정 ──
  resetPassword: publicProcedure
    .input(z.object({ email: z.string().email(), password: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // 1. 인증 여부 확인
      const verification = await ctx.prisma.emailVerification.findUnique({
        where: { email: input.email },
      })
      if (!verification || !verification.isVerified) {
        throw Errors.verificationNotFound()
      }

      // 2. 유저 존재 확인
      const user = await ctx.prisma.user.findUnique({
        where: { email: input.email },
      })
      if (!user) {
        throw Errors.userNotFound()
      }

      // 3. 비밀번호 업데이트
      const hashedPassword = await hashPassword(input.password)
      await ctx.prisma.user.update({
        where: { id: user.id },
        data: { password: hashedPassword },
      })

      // 4. 인증 레코드 삭제
      await ctx.prisma.emailVerification
        .delete({
          where: { email: input.email },
        })
        .catch(() => {})

      // 5. 자동 로그인 토큰 발급
      const accessToken = generateAccessToken(user.id)
      const refreshToken = generateRefreshToken(user.id)

      ctx.res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })

      return {
        accessToken,
        user: {
          id: user.id,
          email: user.email,
          nickname: user.nickname,
        },
        message: '비밀번호가 성공적으로 변경되었습니다.',
      }
    }),

  // ── 토큰 갱신 ──
  refresh: publicProcedure.mutation(async ({ ctx }) => {
    const refreshToken = ctx.req.cookies?.refreshToken as string | undefined

    if (!refreshToken) {
      throw Errors.unauthorized('리프레시 토큰이 없습니다.')
    }

    try {
      const payload = verifyRefreshToken(refreshToken)

      const user = await ctx.prisma.user.findUnique({
        where: { id: payload.userId },
        select: { id: true },
      })

      if (!user) {
        throw Errors.unauthorized('유효하지 않은 토큰입니다.')
      }

      const accessToken = generateAccessToken(user.id)
      const newRefreshToken = generateRefreshToken(user.id)

      ctx.res.cookie('refreshToken', newRefreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })

      return { accessToken }
    } catch {
      throw Errors.unauthorized('만료되었거나 유효하지 않은 토큰입니다.')
    }
  }),

  // ── 로그아웃 ──
  logout: publicProcedure.mutation(({ ctx }) => {
    ctx.res.clearCookie('refreshToken', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    })
    return { success: true }
  }),

  // ── 현재 사용자 정보 ──
  me: protectedProcedure.query(async ({ ctx }) => {
    const user = await ctx.prisma.user.findUnique({
      where: { id: ctx.user.id },
      select: { id: true, email: true, nickname: true },
    })

    return user
  }),
})

import { TRPCError } from '@trpc/server'

export const APP_ERROR_CODE = {
  EMAIL_SEND_FAILED: 'EMAIL_SEND_FAILED',
  EMAIL_ALREADY_REGISTERED: 'EMAIL_ALREADY_REGISTERED',
  ALREADY_VERIFIED: 'ALREADY_VERIFIED',
  VERIFICATION_NOT_FOUND: 'VERIFICATION_NOT_FOUND',
  VERIFICATION_CODE_MISMATCH: 'VERIFICATION_CODE_MISMATCH',
  VERIFICATION_CODE_EXPIRED: 'VERIFICATION_CODE_EXPIRED',
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  USER_NOT_FOUND: 'USER_NOT_FOUND',
} as const

export type AppErrorCode = (typeof APP_ERROR_CODE)[keyof typeof APP_ERROR_CODE]

export class AppError extends TRPCError {
  readonly appCode?: AppErrorCode

  constructor(
    code: TRPCError['code'],
    message: string,
    appCode?: AppErrorCode,
  ) {
    super({ code, message })
    this.appCode = appCode
  }
}

export const Errors = {
  unauthorized: (message = '인증이 필요합니다.') =>
    new AppError('UNAUTHORIZED', message),

  invalidCredentials: (message = '이메일 또는 비밀번호가 일치하지 않습니다.') =>
    new AppError('UNAUTHORIZED', message, APP_ERROR_CODE.INVALID_CREDENTIALS),

  forbidden: (message = '접근 권한이 없습니다.') =>
    new AppError('FORBIDDEN', message),

  notFound: (resource = '리소스') =>
    new AppError('NOT_FOUND', `${resource}을(를) 찾을 수 없습니다.`),

  conflict: (message: string) => new AppError('CONFLICT', message),

  badRequest: (message: string) => new AppError('BAD_REQUEST', message),

  emailSendFailed: (
    message = '인증 메일 발송에 실패했습니다. 잠시 후 다시 시도해 주세요.',
  ) => new AppError('BAD_REQUEST', message, APP_ERROR_CODE.EMAIL_SEND_FAILED),

  emailAlreadyRegistered: (message = '이미 가입된 이메일입니다.') =>
    new AppError('CONFLICT', message, APP_ERROR_CODE.EMAIL_ALREADY_REGISTERED),

  alreadyVerified: (message = '이미 인증이 완료되었습니다.') =>
    new AppError('BAD_REQUEST', message, APP_ERROR_CODE.ALREADY_VERIFIED),

  verificationNotFound: (message = '인증 요청 내역이 없습니다.') =>
    new AppError('BAD_REQUEST', message, APP_ERROR_CODE.VERIFICATION_NOT_FOUND),

  verificationCodeMismatch: (message = '인증 번호가 일치하지 않습니다.') =>
    new AppError(
      'BAD_REQUEST',
      message,
      APP_ERROR_CODE.VERIFICATION_CODE_MISMATCH,
    ),

  verificationCodeExpired: (message = '인증 번호가 만료되었습니다.') =>
    new AppError(
      'BAD_REQUEST',
      message,
      APP_ERROR_CODE.VERIFICATION_CODE_EXPIRED,
    ),

  userNotFound: (message = '가입된 이메일이 아닙니다.') =>
    new AppError('NOT_FOUND', message, APP_ERROR_CODE.USER_NOT_FOUND),
} as const

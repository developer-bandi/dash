import { TRPCError } from '@trpc/server';

export const APP_ERROR_CODE = {
  EMAIL_SEND_FAILED: 'EMAIL_SEND_FAILED',
} as const;

export type AppErrorCode =
  (typeof APP_ERROR_CODE)[keyof typeof APP_ERROR_CODE];

export class AppError extends TRPCError {
  readonly appCode?: AppErrorCode;

  constructor(
    code: TRPCError['code'],
    message: string,
    appCode?: AppErrorCode,
  ) {
    super({ code, message });
    this.appCode = appCode;
  }
}

export const Errors = {
  unauthorized: (message = '인증이 필요합니다.') =>
    new AppError('UNAUTHORIZED', message),

  forbidden: (message = '접근 권한이 없습니다.') =>
    new AppError('FORBIDDEN', message),

  notFound: (resource = '리소스') =>
    new AppError('NOT_FOUND', `${resource}을(를) 찾을 수 없습니다.`),

  conflict: (message: string) => new AppError('CONFLICT', message),

  badRequest: (message: string) => new AppError('BAD_REQUEST', message),

  emailSendFailed: (
    message = '인증 메일 발송에 실패했습니다. 잠시 후 다시 시도해 주세요.',
  ) => new AppError('BAD_REQUEST', message, APP_ERROR_CODE.EMAIL_SEND_FAILED),
} as const;

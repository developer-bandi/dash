import { TRPCError } from '@trpc/server';

export class AppError extends TRPCError {
  constructor(
    code: TRPCError['code'],
    message: string,
  ) {
    super({ code, message });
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
} as const;

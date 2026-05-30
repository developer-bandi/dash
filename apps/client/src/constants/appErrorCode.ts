export const APP_ERROR_CODE = {
  EMAIL_SEND_FAILED: 'EMAIL_SEND_FAILED',
} as const

export type AppErrorCode =
  (typeof APP_ERROR_CODE)[keyof typeof APP_ERROR_CODE]

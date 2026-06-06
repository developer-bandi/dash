export const getLocalStorageItem = (key: string): string | null => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export const setLocalStorageItem = (key: string, value: string): boolean => {
  try {
    localStorage.setItem(key, value)
    return true
  } catch {
    // 용량 초과에러가 발생했을경우 키별 데이터 용량을 모니터링 시스템 측에 전송하여 개발자가 조치(특정 키에서 오래된 값은 제거하는 로직 추가 등)를 해야함
    return false
  }
}

export const removeLocalStorageItem = (key: string): boolean => {
  try {
    localStorage.removeItem(key)
    return true
  } catch {
    return false
  }
}

export const hasLocalStorageItem = (key: string): boolean => {
  return getLocalStorageItem(key) !== null
}

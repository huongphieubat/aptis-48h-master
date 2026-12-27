import { useEffect, useState } from 'react'

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

/** State được lưu trong trình duyệt của người học, không gửi đi đâu. */
export function useStored<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => read(key, fallback))
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Trình duyệt chặn lưu trữ: vẫn dùng được trong phiên này.
    }
  }, [key, value])
  return [value, setValue] as const
}

/** Tên đã nhập ở phiên bản cũ của trang (nếu có) để khỏi nhập lại. */
export function legacyName(): string {
  return read<{ fullName?: string }>('aptis_48h_profile', {}).fullName ?? ''
}

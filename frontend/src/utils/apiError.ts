export function getApiErrorMessage(err: unknown, fallback = 'Xatolik yuz berdi'): string {
  const error = err as {
    response?: { data?: { message?: string | string[] } };
    code?: string;
  };
  const message = error.response?.data?.message;
  if (Array.isArray(message)) return message.join(', ');
  if (typeof message === 'string') return message;
  if (!error.response || error.code === 'ERR_NETWORK') {
    return "Serverga ulanib bo'lmadi. Backend ishlayotganini tekshiring.";
  }
  return fallback;
}

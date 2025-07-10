export const SESSION_KEY = 'paymentSession';

export type PaymentProvider = 'yookassa' | 'sber';

export function savePaymentProvider(provider: PaymentProvider) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(provider));
}

export function loadPaymentProvider(): PaymentProvider | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as PaymentProvider) : null;
  } catch {
    return null;
  }
}

export function clearPaymentProvider() {
  localStorage.removeItem(SESSION_KEY);
}
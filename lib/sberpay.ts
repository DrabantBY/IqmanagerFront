export async function getSberWidget() {
  if (typeof window === 'undefined') return null;

  const module = await import('@sber-ecom-core/sberpay-widget');
  return module.createWidget('PRODUCTION');
}

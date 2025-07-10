let widgetModulePromise: Promise<typeof import('@sber-ecom-core/sberpay-widget')> | null = null;

export async function getSberWidget() {
  if (typeof window === 'undefined') return null;

  if (!widgetModulePromise) {
    widgetModulePromise = import('@sber-ecom-core/sberpay-widget');
  }

  const { createWidget } = await widgetModulePromise;
  return createWidget('PRODUCTION');
}

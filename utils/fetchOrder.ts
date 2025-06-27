import { OrderElement } from "components/Modal/OrderModal/useAddOrder";

export async function fetchOrder(
  url: string,
  order: OrderElement,
): Promise<string> {
  const res = await fetch(url, {
    method: 'POST',
    credentials: 'include',
    body: JSON.stringify(order),
    headers: { 'Content-Type': 'application/json' },
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  const raw = await res.text();

  return raw.trim()
}

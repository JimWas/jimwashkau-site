export function telHref(phone: { number: string; normalized?: string | null }) {
  const trimmed = phone.number.trim();
  if (/[*#]/.test(trimmed)) return `tel:${trimmed.replace(/[^\d*#]/g, '')}`;
  if (phone.normalized) return `tel:${phone.normalized}`;
  if (trimmed.startsWith('+')) return `tel:${trimmed.replace(/[^\d+]/g, '')}`;
  const numeric = trimmed.replace(/\D/g, '');
  return `tel:${numeric || trimmed}`;
}

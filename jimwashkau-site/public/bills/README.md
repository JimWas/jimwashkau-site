# Bills screenshots

Drop bill and credit-card balance screenshots here. The unlisted `/bills` page loads them from this folder.

## Convention

1. Create a folder named after the entry `id` in `src/data/bills.ts`:
   - `public/bills/<id>/`
2. Name the file by period: `YYYY-MM.png` (or `.jpg` / `.webp`).
3. Set `screenshot` on the entry to the public URL:

```ts
{
  id: 'google-workspace',
  label: 'Google Workspace',
  month: 12,
  year: 2026,
  screenshot: '/bills/google-workspace/2026-12.png',
}
```

`public/bills/google-workspace/2026-12.png` → `/bills/google-workspace/2026-12.png`.

Put credit card balances in the `creditCardBalances` array in the same data file (separate page section).

## Current files (December 2026)

- `public/bills/google-workspace/2026-12.png`
- `public/bills/pnc-rewards/2026-12.png`

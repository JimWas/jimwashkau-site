# Bills screenshots

Drop bill screenshots here. The unlisted `/bills` page loads them from this folder.

## Convention

1. Create a folder named after the bill `id` from `src/data/bills.ts`:
   - `public/bills/<bill-id>/`
2. Put image files in that folder (`.jpg`, `.jpeg`, `.png`, or `.webp`).
3. List each file on the bill in `src/data/bills.ts` under `screenshots`:

```ts
screenshots: [
  {
    src: '/bills/<bill-id>/your-file.jpg',
    alt: 'Short description of the screenshot',
  },
],
```

Public URL path mirrors this folder: `public/bills/rent/april.jpg` → `/bills/rent/april.jpg`.

Until a file exists, the page shows a “Screenshot pending” slot with the expected path.

## Examples (placeholders already wired)

- `public/bills/placeholder-rent/statement.jpg`
- `public/bills/placeholder-utilities/bill.jpg`
- `public/bills/placeholder-subscription/receipt.jpg`

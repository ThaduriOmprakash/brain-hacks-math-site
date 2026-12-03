# Private paid product files

Place purchased digital files here, outside `public/`:

- Keep original PDFs, ZIPs and other paid downloads private.
- Never expose paths under `/private-products/` or `/public/`.
- Serve files only after payment verification and a signed, expiring download token.
- Back up this folder outside the Git repository.
- Use server-side environment variables for payment and signing secrets.

# Niffy Strands Showcase

I built this storefront to make it easier to compare wigs and hair services before starting a conversation on WhatsApp. You can browse the catalog, see product photos up close, and put your choices into a prefilled order message.

## Preview locally

With permission to run the source, use Node.js 20.9 or newer and npm:

```sh
cd storefront
npm ci
npm run dev
```

Open http://localhost:9898. The catalog uses bundled product data when `DATABASE_URL` is unset. Next.js fetches Google Fonts during compilation, so the first compile may need internet access.

The default WhatsApp destination is a placeholder. To preview links with a number you control, set `NEXT_PUBLIC_WHATSAPP_NUMBER` to digits only, including the country code, before starting the app. Do not use real customer data in this demo. The storefront does not take payments.

Run `npm test`, `npm run typecheck`, and `npm run lint` from `storefront/` to check changes.

## Rights

The project is source-available for inspection, not open source. All rights reserved. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

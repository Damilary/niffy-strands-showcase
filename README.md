# Niffy Strands

I built Niffy Strands as a luxury hair-commerce storefront and digital operations platform after seeing how much sales time went into repetitive DM back-and-forth over specs, lengths, and prices. Customers can compare wigs and hair services, inspect product photos up close, and generate a prefilled WhatsApp order inquiry in one step.

## Run locally

Use Node.js 20.9 or newer and npm:

```sh
cd storefront
npm ci
npm run dev
```

Open http://localhost:9898. The catalog uses bundled product data when `DATABASE_URL` is unset. Next.js fetches Google Fonts during compilation, so the first compile may need internet access.

The default WhatsApp destination is a placeholder. Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to digits only (including country code) before starting the app to test live handoff links.

Run `npm test`, `npm run typecheck`, and `npm run lint` from `storefront/` to verify changes.

## License

Built by Abdulrahman Damilare Jimoh ([Veloce Creative](https://github.com/veloce-creative)). All rights reserved. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

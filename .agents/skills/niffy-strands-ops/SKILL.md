---
name: niffy-strands-ops
description: Preview and check the Niffy Strands storefront.
version: 0.1.0
license: All rights reserved; see repository LICENSE.
---

# Niffy Strands operations

Use this guide for local storefront previews and handoffs. It does not authorize deployments or customer contact.

1. Read `AGENTS.md`. Use the setup in `README.md` and leave `DATABASE_URL` unset for a bundled catalog preview.
2. Open `/` and `/catalog` on the local server. Open a product and check its images and order link without sending a message.
3. Run `npm test`, `npm run typecheck`, `npm run lint`, and `npm run security:scan` from `storefront/` when applicable. Record the results and anything not run.
4. Inspect the diff. Keep environment files, credentials, real contact data, and machine-local paths out of tracked files.

The default WhatsApp destination does not represent a live number. If a build stalls fetching fonts, report the network dependency rather than changing the typography as part of a packaging task.

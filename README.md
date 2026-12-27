# VANDERING®

**THE WHOLE WORLD IS YOUR MARKET.**  
**NOT SHOPPING. HUNTING.**

This repository is the GitHub Pages home for the VANDERING product-discovery website.

## Website package

Upload the contents of the supplied `VANDERING-GitHub-Project.zip` to the repository root (not the ZIP file itself). Keep `index.html` at the root.

The package contains:
- Existing VANDERING lookbook design, preserved and connected to Supabase catalogue loading
- Google and email authentication pages
- Customer account page
- Owner Admin product/CMS dashboard
- Employee workspace
- Customer support/complaint page
- Supabase browser client
- Incremental SQL migration
- Supabase Edge Functions for employee invitations and complaint email responses

## Supabase

Project: `oranbdabnfnphjmuizew`

The browser publishable key is configured in `supabase-client.js`. Never add a service-role key, OAuth secret, SMTP password or email-provider API key to this repository.

Before launch, follow `supabase/README.md` in the ZIP: inspect and back up the existing database, apply the incremental migration, configure Google and Email Auth, deploy the Edge Functions, and set server-side secrets.

## GitHub Pages

After uploading the project files:
1. Open Settings → Pages.
2. Select Deploy from a branch.
3. Choose `main` and `/(root)`.
4. Save.

Expected project URL: https://vandering.github.io/Vandering/

Add that URL and its auth callback paths to the Supabase Auth redirect allow-list.

**Do not run an initial-schema reset against the existing Supabase project.**

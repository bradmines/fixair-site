# FixAIR contact form worker

Cloudflare Worker that emails new website leads to Brad (brad@bradmines.com) and Tom (fixairheatandcool@gmail.com) through Resend.

- Public URL: `https://fixair-contact.bradmines.workers.dev`
- Live site posts to: `https://www.fixairheatandcool.ca/api/contact`
- From address: `FixAIR Website <forms@bradmines.com>`
- Reply-To is the customer's email when they provide one
- Secret: `RESEND_API_KEY` (sending-only key, restricted to bradmines.com)

The live FixAIR site is still hosted on Railway (`fixair-site`, production deploys from `main`). This worker only handles the form POST. Cloudflare sits in front of the domain and routes `/api/contact*` here so the request never hits Express.

Do not commit API keys. To update the worker after a code change, deploy the script and keep the existing `RESEND_API_KEY` secret.

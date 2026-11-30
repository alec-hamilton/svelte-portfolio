# Portfolio

[alechamilton.net](https://alechamilton.net)

A SvelteKit site, prerendered to static files and served from Cloudflare. The projects it shows
are in [src/data/projects.js](src/data/projects.js).

## Developing

You'll need Node 22.17 or later.

```bash
npm install
npm run dev
npm run lint
```

## Deploying

`npm run build` writes the whole site to `build/` as plain HTML, CSS and fonts.
[wrangler.jsonc](wrangler.jsonc) serves that folder from a Cloudflare Worker that has no code of
its own, on alechamilton.net and www.alechamilton.net. Cloudflare Workers Builds deploys every push
to main.

Setting it up, once, in the Cloudflare dashboard:

1. **Move the domain's DNS to Cloudflare.** Add alechamilton.net as a domain on the Free plan.
   Cloudflare copies the existing DNS records: delete the two that point at Vercel, the `A` record
   for `alechamilton.net` and the `CNAME` for `www`. Then, in Squarespace Domains, switch the
   domain to custom nameservers and enter the two Cloudflare gives you. Wait until Cloudflare shows
   the domain as Active.
2. **Connect the repo.** In Workers & Pages, create an application by importing the
   `svelte-portfolio` repository. Keep the name `svelte-portfolio`, which must match `name` in
   wrangler.jsonc, with build command `npm run build` and deploy command `npx wrangler deploy`.
   The first deploy attaches both domains and issues their certificates.
3. **Delete the old Vercel project**, so pushes stop building there too.

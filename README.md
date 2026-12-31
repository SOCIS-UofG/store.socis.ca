# store.socis.ca

It's live at https://store-socisuofg.vercel.app.

A preview of the merch store. Nothing's for sale yet, so there's no cart or checkout.

![The site](docs/screenshot.png)

It's built with Next.js, React and TypeScript.

## Run it

```bash
npm install
npm run dev
```

It's on http://localhost:3000. `npm run check` runs the types, the linter and the formatter.

## Where things are

- `src/app`: the pages
- `src/components`: the parts only this site uses
- `src/ui`: the design every SOCIS site shares

`src/ui` is the same in every SOCIS repo. If you change something there, copy it to the others.

## Good to know

- The products are in `src/components/products.ts`. The home page shows the first three, from `/api/products`.
- To sell them for real, it needs a Stripe account, prices and a checkout.

## License

MIT

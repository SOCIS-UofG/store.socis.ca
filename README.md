# store.socis.ca

It's live at https://store-socisuofg.vercel.app.

The merch store. Products, prices and photos come from Stripe, and people pay on Stripe's own page.

![The site](docs/screenshot.png)

It's built with Next.js, React and TypeScript and Stripe.

## Run it

1. Copy `.env.example` to `.env` and fill it in.
2. Install and start it:

```bash
npm install
npm run dev
```

It's on http://localhost:3000. `npm run check` runs the types, the linter and the formatter.

## Where things are

- `src/app`: the pages
- `src/components`: the parts only this site uses
- `src/server`: everything that touches Stripe
- `src/ui`: the design every SOCIS site shares

`src/ui` is the same in every SOCIS repo. If you change something there, copy it to the others.

## Good to know

- What's for sale is the list of price ids in `src/server/products.ts`. Change names, prices and photos in Stripe. They show up here within five minutes.
- The browser only sends how many of what. Prices never come from the browser.

## License

MIT

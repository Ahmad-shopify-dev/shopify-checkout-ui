# ThankYou Page App

This app is built on the Shopify React Router template and currently includes:

- App-specific webhook handlers
- Checkout UI extension blocks for Thank You and Order Status pages
- Server-side data fetching examples with route `loader`

## Implemented features

### Webhooks

Configured in `shopify.app.toml` and handled in route files:

- `app/uninstalled` -> `app/routes/webhooks.app.uninstalled.jsx`
- `app/scopes_update` -> `app/routes/webhooks.app.scopes_update.jsx`
- `carts/update` -> `app/routes/webhooks.carts.update.jsx`

How it works:

1. Shopify sends webhook requests to subscribed URIs.
2. Route `action` verifies request using `authenticate.webhook(request)`.
3. Payload is processed/logged and the route returns `new Response()`.

### Thank You and Order Status UI blocks

Extension location:

- `extensions/thankyou-extension`

Targets in `extensions/thankyou-extension/shopify.extension.toml`:

- `purchase.thank-you.block.render`
- `purchase.order-status.block.render`

UI code:

- `extensions/thankyou-extension/src/Checkout.jsx`

Current behavior:

- Thank You page: shows a post-purchase message and link to order status page
- Order Status page: shows order-related info and status link (when available)

Important:

- Checkout extension targets are configured in `shopify.extension.toml`
- They are **not** configured in `shopify.app.toml`

### Additional page data example

Service:

- `app/services/jsonplaceholder.server.js`

Route:

- `app/routes/app.additional.jsx`

Behavior:

- Uses `loader` to fetch JSONPlaceholder posts server-side
- Renders fetched data on the additional page

## App architecture notes

- `loader` -> read/fetch data (GET)
- `action` -> write/mutate data (POST/PUT/PATCH/DELETE)
- `useLoaderData()` -> read route loader output in UI
- `useFetcher()` -> submit data and read action/loader response without navigation

## Run locally

```bash
npm install
npm run dev
```

## Deploy updates

```bash
npm run deploy
```

## Setup extension block in Shopify admin

1. Run the app with `npm run dev`
2. Open Checkout and accounts editor in Shopify admin
3. Add `thankyou-extension` block to:
   - Thank You page
   - Order Status page
4. Save/Publish checkout customization
5. Place a test order to verify block rendering

## Troubleshooting

- Block not visible:
  - Verify target names in `shopify.extension.toml`
  - Ensure block is added in Checkout editor and published
  - Restart dev with reset if needed: `shopify app dev --reset`
- Webhook not firing:
  - Check topic/URI mapping in `shopify.app.toml`
  - Ensure matching route file exists and exports `action`
  - Re-sync app config by running `npm run dev` or `npm run deploy`

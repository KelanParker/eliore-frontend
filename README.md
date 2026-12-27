# ELIORE

The shop front of ELIORE, a demo cosmetics store. Visitors browse products, fill a cart and go through checkout, and there are screens for managing products and orders.

<!-- Screenshot to add: docs/home.png, the home page -->

| | |
|---|---|
| This repo | The shop and admin screens |
| API | [eliore-backend](https://github.com/KelanParker/eliore-backend) |

This is a demo project. The store and its people are made up.

## Features

- **Shop**: product list, product page, cart, checkout and order confirmation.
- **Admin screens**: add, edit and delete products, and view orders.
- **Image manager**: uploads pictures to Supabase Storage.
- **Information pages**: about, contact, FAQ, privacy and terms.

<!-- Screenshot to add: docs/product.png, a product page with sample data -->

## Built with

| | |
|---|---|
| Interface | [React 19](https://react.dev), React Router, [Tailwind CSS](https://tailwindcss.com) |
| Build | [Vite 7](https://vite.dev) |
| Pictures | [Supabase](https://supabase.com) Storage |

## Run it locally

Start [eliore-backend](https://github.com/KelanParker/eliore-backend) first, then:

```
npm install
npm run dev      # http://localhost:5173
```

Copy `.env.example` to `.env` and fill it in:

| Name | What it is |
|---|---|
| `VITE_BACKEND_URL` | The API address, `http://localhost:5000` on your computer |
| `VITE_SUPABASE_URL` | Your Supabase project address |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase public key |

## Known limits

- The login page uses built-in demo accounts and isn't connected to the API yet, so admin changes can't be saved.
- There is no real payment.

## Credits

Built by Kelan Parker.

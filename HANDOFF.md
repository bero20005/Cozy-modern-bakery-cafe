# Client handoff guide

## 1. Adapt the site for a client

Work through these in order. Most clients need only the first five.

| Step | File | What to change |
|---|---|---|
| 1 | `src/config/site.ts` | Name, address, phone, email, Instagram, opening hours, booking rules, legal details |
| 2 | `src/content/menu-items.ts` | Items, prices, allergens, vegan labels, bake times |
| 3 | `src/content/en/menu.ts` | Item names and descriptions |
| 4 | `src/content/en/copy.ts` | Headlines, buttons, messages, Google title and description |
| 5 | `src/content/en/legal.ts` | Privacy and legal text |
| 6 | `src/app/globals.css` | Colours, in the block at the top |
| 7 | `src/app/icon.svg` | Browser icon |
| 8 | `public/images/` | Photos, see [IMAGE_SLOTS.md](IMAGE_SLOTS.md) |

Then run `npm run check`. It fails if, for example, an item has no name, an item with milk or egg is marked vegan, or a colour pair is too hard to read. Some tests describe the sample cafe (Vienna, closed on Mondays), so update those in `tests/` when the client's facts differ.

### Add or remove a menu item

1. In `src/content/menu-items.ts`, copy a line, give it a new `id` such as `"plum-tart"`, and set its details. Prices are in cents: `450` is €4.50.
2. In `src/content/en/menu.ts`, add a line with the same `id` for its name and description.
3. Add the photo as `public/images/menu/plum-tart.jpg`, and add the file to `IMAGE_SLOTS.md`.

To remove an item, delete it in the same places. `signature: true` puts an item in "Three to start with". It needs its own photo, `signature-<id>.jpg`.

### Opening hours

In `site.ts`, days are numbered from `0` (Sunday) to `6` (Saturday). `null` means closed. The "Warm now" line, visit card, booking times and Google details all follow these hours.

### Colours

The share image, browser icon and browser bar do not read the colour block. If you change the brand colours, also update `src/app/(en)/opengraph-image.tsx`, `src/app/icon.svg` and `themeColor` in `src/app/(en)/layout.tsx`.

## 2. Put it online with Vercel

### With GitHub (recommended: every push updates the site)

1. Create an empty repository on [github.com](https://github.com/new).
2. In the project folder, run these commands with your own repository address:

```bash
git init
git add .
git commit -m "First version"
git branch -M main
git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
git push -u origin main
```

3. Sign in at [vercel.com](https://vercel.com), choose **Add New > Project**, and import the repository.
4. Keep the suggested settings and choose **Deploy**.

### Without GitHub

```bash
npx vercel
npx vercel --prod
```

The first command sets up the project and makes a test version. The second one publishes it.

### Connect a domain

1. In the Vercel project, open **Settings > Domains** and add the domain. Vercel shows the DNS records to set.
2. Under **Settings > Environment Variables**, add `NEXT_PUBLIC_SITE_URL` with the full address, such as `https://www.example.at`.
3. Deploy again.

Check Vercel's current plan terms before hosting a paying client. Its free plan has been limited to non-commercial use.

## 3. Switch from demo to live

In demo mode, bookings are checked but sent nowhere, and search engines are asked not to list the site.

1. Create a webhook in a tool such as Make, Zapier or n8n that emails the cafe or adds a row to a sheet. It receives:

```json
{
  "cafe": "Ember & Crumb",
  "date": "2027-01-02",
  "time": "10:00",
  "guests": 4,
  "name": "Ana Example",
  "email": "ana@example.com"
}
```

2. In Vercel, add the webhook address as `RESERVATION_WEBHOOK_URL`. Keep it private: anyone who has it can send fake bookings.
3. In `src/config/site.ts`, set `demo: false`, then deploy.
4. Make a test booking and check that the cafe receives it.

If the webhook is missing or fails, guests see an error with the phone number. They never see a false confirmation.

**What the booking form does not do:** it does not count free tables, and it does not email guests. The cafe confirms each request itself. The form has a hidden field against simple spam bots, but no limit on how often someone can send it. If a client gets spam, add a rate limit in Vercel's firewall.

## 4. Check before launch

- [ ] Name, address, phone, email and Instagram are the client's own
- [ ] Opening hours and public holidays are agreed (holidays are not handled automatically)
- [ ] Prices are correct
- [ ] The client has confirmed **every allergen and vegan label** against their recipes
- [ ] The allergen note about one shared kitchen is true for this client
- [ ] Every [bracket] in `site.ts` and `legal.ts` is replaced
- [ ] The legal text has been checked by someone qualified. Austrian businesses must publish a legal notice (Impressum) and privacy information
- [ ] Photos are in place and may be used
- [ ] `demo` is `false`, and a test booking has arrived
- [ ] `npm run check` and `npm run build` finish without errors

## 5. Add Georgian later

1. Copy `src/content/en/` to `src/content/ka/` and translate the texts. Keep every `id` and every `{placeholder}` unchanged.
2. Copy `src/app/(en)/` to `src/app/(ka)/ka/`, then in the copies:
   - import from `@/content/ka/...`
   - use `lang="ka"`, `locale="ka"`, `homePath="/ka"` and `privacyPath="/ka/privacy"`
   - change the page addresses to start with `/ka`, including `canonical`, the Open Graph `url` and the 404 links
3. The included Manrope file has no Georgian letters. Add Noto Sans Georgian to `src/assets/fonts/`, define it in `src/lib/fonts.ts` like Manrope with the same variable name `--font-manrope`, and use it in the Georgian `layout.tsx`. Set the `fonts` in the Georgian `opengraph-image.tsx` too.
4. Add the `/ka` pages to `src/app/sitemap.ts`, and a language link to the navbar.

English addresses stay the same.

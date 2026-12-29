# Ember & Crumb

A cafe and bakery website template: live "Warm now" line, filterable menu with allergens, booking drawer, privacy and legal page, and 404 page.

Built with Next.js, TypeScript and Tailwind CSS. No database.

## Run it on your computer

1. Install **Node.js 22.12 or newer** from [nodejs.org](https://nodejs.org) (choose the LTS version).
2. Unzip the project and open the `ember-and-crumb` folder in VS Code.
3. Open the terminal in VS Code (**Terminal > New Terminal**) and run:

```bash
npm install
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000). Changes appear as soon as you save a file. Press `Ctrl + C` in the terminal to stop.

If port 3000 is busy, the terminal shows the address it used instead.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site while you work on it, with photo guides visible |
| `npm run check` | Looks for code mistakes and runs all automatic tests |
| `npm run build` | Builds the finished site |
| `npm start` | Runs the finished site after a build, as visitors see it |

Run `npm run check` before every deploy.

## Guides

- [HANDOFF.md](HANDOFF.md): adapt the site for a client, put it online, switch on real bookings
- [IMAGE_SLOTS.md](IMAGE_SLOTS.md): photo checklist

## Where things are

```text
src/
  config/site.ts         Business facts, opening hours, booking rules, demo switch
  config/image-slots.ts  Photo filenames and sizes
  content/menu-items.ts  Prices, allergens, vegan labels, bake times
  content/en/            All English texts
  app/globals.css        Colours, type sizes, corner radius
  app/(en)/              Pages
  components/            Sections, menu, booking drawer
  lib/                   Opening hours, booking and menu rules
public/images/           Your photos
tests/                   Automatic checks
```

The Manrope font is included under the SIL Open Font License (`src/assets/fonts/OFL.txt`).

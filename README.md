# Cheaply

Mobile-first demo web app (Angular 18 + Angular Material 3). Frontend only – every backend call is mocked.

## Live demo

The ready-built app is in `docs/` and is served by GitHub Pages
(Settings → Pages → Deploy from a branch → `main` / `/docs`).

To publish a new version after changing the code:

```bash
npm install
npx ng build --base-href ./
# replace the contents of docs/ with dist/cheaply/browser/ (keep docs/.nojekyll), then commit
```

## Run locally

```bash
npm install
npm start          # http://localhost:4200
```

Open it in the browser's device toolbar (e.g. iPhone 14) or on a phone on the same network (`ng serve` listens on `0.0.0.0`).

## Game images

Put the three athlete photos (with the ball removed) in `src/assets/Images/` as:

- `image-1.jpg`
- `image-2.jpg`
- `image-3.jpg`

Until they exist, the game falls back to `placeholder-1..3.svg`. Names and sports are configured in
`src/app/root/apis/cheaply/mocks/game.mock.ts`.

## Structure (mirrors spoofing-protector-frontend)

```
src/app
├── app.module.ts / app-routing.module.ts / app.component.*   shell + routes (routePaths)
├── bottom-nav/                         floating pill navigation
├── modules/                            one folder per page (component + page service)
│   ├── home/  offers/  game/  activity/  account/  about/  notifications/
├── root/
│   ├── apis/api.base.service.ts        HTTP base (copied from spoofing-protector)
│   ├── apis/cheaply/
│   │   ├── dto/                        API types
│   │   ├── mocks/                      mock data
│   │   ├── remote-controllers/         one service per backend controller
│   │   └── remote.cheaply.api.service.ts
│   └── providers/app-initializer/      loads assets/config/config.<mode>.json
├── shared/  components/ services/ utils/
src/styles                              theme, abstract (colors, mixins), base, layout
```

Mocks are switched by `useMocks` in `src/assets/config/config.*.json`. With `useMocks: false`, the
remote controllers call the real endpoints through `ApiBaseService`.

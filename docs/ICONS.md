# File & Folder Icon Reference

All icons in **Vespera Icons** are original 24×24 geometric SVGs using a unified corner radius, stroke weight, and twilight color palette.

## Languages (`icons/languages/`)
- `html`, `css`, `scss`
- `javascript`, `typescript`
- `python`, `java`, `c`, `cpp`, `php`, `go`, `rust`, `ruby`, `swift`, `kotlin`
- `shell` (`.sh`, `.bash`, `.zsh`, `.ps1`)
- `graphql` (`.graphql`, `.gql`)

## Frameworks (`icons/frameworks/`)
- `react` (`.jsx`), `react_ts` (`.tsx`)
- `nextjs` (`next.config.js/ts/mjs`)
- `nodejs`, `vue`, `vite` (`vite.config.*`), `tailwind` (`tailwind.config.*`)

## Databases & Infrastructure (`icons/databases/`)
- `sql`, `sqlite`, `prisma`
- `docker` (`Dockerfile`, `docker-compose.yml`), `kubernetes`

## Config & Tooling (`icons/config/`)
- `json`, `yaml`, `xml`, `toml`, `env` (`.env`, `.env.example`, etc.)
- `git` (`.gitignore`, `.gitattributes`), `eslint`, `tsconfig`
- `npm` (`package.json`), `lock` (`package-lock.json`, `yarn.lock`), `pnpm` (`pnpm-lock.yaml`), `settings`

## General Files (`icons/files/`)
- `file` (default), `markdown`, `readme`, `license`, `test` (`*.test.*`, `*.spec.*`)
- `image`, `video`, `audio`, `pdf`, `font`, `archive`

## Folder Icons (`icons/folders/`, closed + open states)
- Default `folder`
- `src`, `app`, `pages`, `components`, `public`, `assets`, `images`, `styles`
- `hooks`, `utils`, `lib`, `config`, `tests`, `docs`
- `database`, `migrations`, `api`, `backend`, `frontend`
- `node_modules`, `.github`, `.vscode`

## Regenerating Icons
Run:
```bash
node scripts/generate-icons.js
npm run validate:icons
```

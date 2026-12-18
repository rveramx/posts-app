# Posts

A small practice Expo app for browsing posts from JSONPlaceholder API: serves as a
feed with post info, search bar, persisted favorites and detail screen with comments.

## How to run

This is a development build, won't run in Expo Go.

### Requirements:

- Node LTS
- Xcode with an iOS simulator
- Android Studio with an emulator

```bash
npm install
npm run ios       # or: npm run android
npm test
```

`ios/` and `android/` are generated (using Continuous Native Generation) and
gitignored. To regenerate them: `npx expo prebuild --clean`.

## Architecture

```
src/
  app/              routes: screens, compose hooks and components
  api/              network wrapper, endpoint functions, response types
  features/posts/   query hooks, pure helpers, favorites store, post components
  components/       shared UI reusables
  theme/            primitive tokens and semantic, themed colors
```

Unidirectional data flow: `api` → `features` (TanStack Query hooks) → `app` (screens).
Server data lives only in TanStack Query. Zustand holds only what the user
owns, in this case the favorites functionality.

## What I'd add next

- Runtime validation of API responses with zod against a real backend
- `onlineManager` wired to network state and a minimal offline experience
- Pagination, if needed
- A screen-level test with mocked HTTP

## AI use

AI was used for scaffolding, boilerplate, tests, bug-identification reviews, documentation drafting review.

Decisions were deliberate and considered by me (Roland) on the specific requirements of the task and documented accordingly in code comments only where needed.

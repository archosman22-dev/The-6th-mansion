# The 6th – Mansion Hunt

An Android mystery-game prototype built with Expo and React Native.

## Current prototype
- Atmospheric English-language home screen.
- Create/join room flow with a room code.
- Five investigator slots in a waiting lobby.
- Ten-room mansion map and room detail screens.
- Local inventory, clue and puzzle interaction examples.

## Supabase connection foundation
The app uses Expo public environment variables (not Vite variables):

- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

1. Copy `.env.example` to `.env`.
2. Put your Supabase Project URL and Publishable key in `.env`.
3. Never put a Supabase Secret key, `service_role` key, or database password in the app.
4. Install dependencies with `npm install`, then run `npx expo start`.

The Supabase client is initialized in `src/lib/supabase.js`. This commit prepares the client connection only; it does not yet implement online rooms, authentication, realtime player movement, or database security policies. Those will be added in the next milestone before multiplayer is enabled.

## Current prototype limitations
Room codes, player slots, clues, inventory and actions are still local preview data and are not synchronized between devices.

## Run locally
1. Install Node.js LTS.
2. Copy `.env.example` to `.env` and fill in the two public values.
3. Run `npm install`.
4. Run `npx expo start`.
5. Open the project with Expo Go on Android.

## Android package
com.archosman22.the6thmansion

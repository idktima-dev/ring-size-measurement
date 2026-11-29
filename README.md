# Ring Size Measurement App

A cross-platform Expo and React Native app that estimates ring size from a photo of a finger or an existing ring, using a standard bank card as a visual reference.

## Screenshots and demo

No product screenshots or demo video are included in this repository. The available images are app or framework assets rather than screenshots of the application in use. Suggested manual captures:

- Welcome screen.
- Camera screen in finger mode, with a bank card visible alongside the finger.
- Camera screen in ring mode, with a bank card visible alongside the ring.
- Example result screen, clearly labelled as an estimate.
- Language selection screen.

## Overview

Choose a finger or ring mode, take a photo or select one from the device, and submit it for AI analysis. The result screen shows estimated EU and US ring sizes and an estimated inner diameter in millimeters, or an analysis error.

The app is intended as a sizing aid. Its output is generated from image interpretation and is not a calibrated or physically verified measurement.

## Features

- Capture a photo with the device camera or choose an existing image.
- Analyze either a finger or an existing ring.
- Return estimated EU size, US size, and inner diameter.
- Display image-analysis errors returned by the service.
- English, German, and Ukrainian interface translations, with the selected language saved on the device.
- Log app and analysis events using Firebase Analytics.

## How it works

1. The app captures or selects an image in the [camera screen](./src/app/camera.tsx).
2. The [image service](./src/services/imageService.ts) resizes the image to 1200 pixels wide and compresses it as JPEG; the [analysis service](./src/services/openAIService.ts) reads it as Base64.
3. The app sends the image, selected mode, and interface language to a Supabase Edge Function named `analyze` through the [Supabase client](./src/lib/supabase.ts).
4. The function selects a finger or ring prompt and sends the image to the OpenAI Responses API using the `gpt-5` model.
5. The response is constrained to an object containing `euSize`, `usSize`, `diameter`, and `error`; the app displays the returned estimate or error.

There is no local image geometry, card-edge detection, camera calibration, or deterministic size-conversion algorithm in the client. The bank card is a prompt-level visual reference for the model; the app does not detect or measure it. Results can vary with image quality, perspective, and model output.

## Technology stack

- TypeScript, React 19, and React Native 0.86.
- Expo SDK 57 and Expo Router.
- Expo Camera, Image Picker, Image Manipulator, and FileSystem.
- Zustand for in-memory analysis results; AsyncStorage for language preference.
- i18next and react-i18next for English, German, and Ukrainian translations.
- Supabase JavaScript client and Supabase Edge Functions (Deno).
- OpenAI Responses API with the `gpt-5` model and Zod structured output.
- React Native Firebase Analytics.
- npm for JavaScript dependencies; Gradle for Android and CocoaPods for iOS native builds.

## Project structure

```text
src/
  app/                 Expo Router screens
  components/          Camera, result, and settings UI
  locales/             English, German, and Ukrainian translations
  services/            Image, gallery, AI request, language, and analytics services
  store/               In-memory analysis state
  types/               TypeScript data types
assets/                App icons and other bundled images
android/, ios/         Native project directories (ignored by this repository)
```

The [application routes](./src/app) and client code are part of this repository. The Supabase function source currently resides in a sibling `supabase/` directory outside this Git repository. It is therefore not included in a clone of this repository. The function contract is visible in the client code, but the backend source must be obtained and maintained separately for a complete, self-contained publication.

## Installation and setup

Requirements: Node.js/npm and a configured Supabase project with the compatible analysis function. Native Android or iOS builds also require the corresponding platform toolchain.

1. Clone this repository and change into its root directory.
2. Install JavaScript dependencies:

   ```sh
   npm install
   ```

3. Create the local environment file:

   ```sh
   cp .env.example .env
   ```

4. Set the Supabase project URL and public anon key in `.env`.
5. Configure the backend as described below.

Do not commit `.env`, Firebase service configuration files, or private credentials.

## Environment variables

| Variable                        | Purpose                                                                                                                      |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `EXPO_PUBLIC_SUPABASE_URL`      | Supabase project URL used by the app client.                                                                                 |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Public Supabase anon key used by the app client.                                                                             |
| `OPENAI_API_KEY`                | Required by the Edge Function at runtime; configure as a server-side Supabase Function secret, never in the app environment. |

The `EXPO_PUBLIC_` variables are included in the client bundle. They must not contain private service-role credentials. The OpenAI key must remain server-side.

## Running the application

Start the Expo development server:

```sh
npm run start
```

The package also defines these platform commands:

```sh
npm run android
npm run ios
npm run web
```

Android and iOS commands require their native toolchains and Firebase configuration appropriate to your own project. The web script is present in the package configuration, but browser compatibility of the camera and native analytics integrations has not been verified; this repository is presented as a mobile application.

## Backend setup

The client expects a Supabase Edge Function named `analyze` that accepts `imageBase64`, `mode`, and `language`, and returns the structured analysis response. The function requires `OPENAI_API_KEY` in its server-side environment.

The function source is not inside this repository, so a clean clone does not include the code needed to deploy or run that backend. Obtain the matching backend source separately and configure its Supabase project and OpenAI secret before expecting image analysis to work. No live service URL or deployment is provided here.

## Known limitations

- Results are AI-generated estimates, not calibrated physical measurements; no accuracy benchmark or confidence score is provided by the app.
- The backend function source is maintained outside this repository.
- Several settings entries (photo guide, privacy, rate app, and about) are displayed but have no implemented actions.
- The analysis function is configured without JWT verification in the current Supabase configuration. Before exposing a public instance, its access and usage limits should be reviewed because requests can trigger a paid model call.
- No application test suite is included in the package configuration.

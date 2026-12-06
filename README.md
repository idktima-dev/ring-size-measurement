# Ring Size Measurement

A cross-platform ring-size estimation app built with **Expo, React Native, TypeScript, Supabase, and OpenAI**.

## Live demo

**[Open the Web Demo](https://idktima-dev.github.io/ring-size-measurement/)**

The public demo is hosted on GitHub Pages. It is the Web version of the app and includes demo-specific notices for features that are not active in this presentation build.

## What it does

The app helps estimate a ring size from a photo of either a finger or an existing ring. A standard bank card is used as a visual reference when taking the photo. The selected image is sent to a Supabase Edge Function, which uses the OpenAI API to analyze it. The app displays the returned EU and US size estimates and an estimated inner diameter.

**Important:** Results are AI-generated estimates, not calibrated physical measurements or a guarantee of fit. Image quality, lighting, camera angle, perspective, and placement of the reference card can affect the result. Verify a size with a physical ring sizer or jeweler before making a purchase.

## Features

- Two analysis modes: finger and existing ring.
- Take a photo or select an image from the device.
- AI-powered image analysis through a Supabase Edge Function.
- Estimated EU size, US size, and inner diameter in millimeters.
- English, German, and Ukrainian interface.
- Photo Guide with practical instructions for preparing an image.
- Settings screen with project information and Web-demo explanations for inactive actions.
- Expo Web build published through GitHub Pages.

## Tech stack

- **App:** TypeScript, React 19, React Native, Expo SDK 57, Expo Router.
- **UI and state:** React Native components, Zustand.
- **Localization:** i18next and react-i18next.
- **Backend:** Supabase Edge Functions (Deno) and Supabase JavaScript client.
- **AI:** OpenAI Responses API (gpt-5) with structured output validation.
- **Web hosting and CI/CD:** GitHub Pages and GitHub Actions.

## How it works

1. The user selects finger or ring mode and takes a photo or chooses an existing image.
2. The app prepares the image and sends it with the selected mode and interface language to the Supabase Edge Function named analyze.
3. The Edge Function selects the corresponding analysis prompt and calls the OpenAI Responses API.
4. The response is validated against the expected result structure.
5. The app displays the estimated sizes or an analysis error.

The bank card is a visual reference for the AI model. The client does not perform deterministic card-edge detection, camera calibration, or physical measurement.

## Repository structure

~~~text
.
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
└── ring-size-app/
    ├── src/
    │   ├── app/          # Expo Router screens
    │   ├── components/   # Reusable UI components
    │   ├── locales/      # EN, DE, and UK translations
    │   ├── services/     # Image, AI, gallery, and analytics services
    │   ├── store/        # App state
    │   └── types/
    ├── assets/
    ├── app.json
    ├── package.json
    └── package-lock.json
~~~

The Supabase Edge Function source is maintained separately from this repository. The deployed backend is required for image analysis; a clone of this repository alone does not contain everything needed to deploy the backend.

## Run locally

Requirements: Node.js 22 or a compatible current Node.js release, npm, and a configured Supabase project with the analyze Edge Function deployed.

1. Clone the repository.
2. Enter the Expo app directory:

   ~~~bash
   cd ring-size-app
   ~~~

3. Install dependencies:

   ~~~bash
   npm ci
   ~~~

4. Create your local environment file:

   ~~~bash
   cp .env.example .env
   ~~~

5. Set the Supabase URL and public anon key in .env.
6. Start the Web version:

   ~~~bash
   npm run web
   ~~~

The Expo development server will provide a local browser URL. Camera access requires browser permission; image selection can also be used.

## Environment variables

| Variable | Purpose |
| --- | --- |
| EXPO_PUBLIC_SUPABASE_URL | Supabase project URL used by the app. |
| EXPO_PUBLIC_SUPABASE_ANON_KEY | Public Supabase anon key used by the app. |
| EXPO_PUBLIC_FIREBASE_API_KEY | Optional Firebase Web configuration. |
| EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN | Optional Firebase Web configuration. |
| EXPO_PUBLIC_FIREBASE_PROJECT_ID | Optional Firebase Web configuration. |
| EXPO_PUBLIC_FIREBASE_APP_ID | Optional Firebase Web configuration. |
| EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID | Optional Firebase Web Analytics configuration. |

The OpenAI API key must be configured as a **server-side Supabase Function secret** named OPENAI_API_KEY. Never place it in the Expo app or expose a Supabase service-role key in client-side environment variables.

For GitHub Pages, the Supabase public configuration is supplied through GitHub Actions repository variables. The workflow builds the Web app and deploys the exported files when changes are pushed to main.

## Current scope and limitations

- The public portfolio deployment targets **Web**. The project is built with Expo and retains its native app source, but this README does not claim that current Android or iOS release builds have been tested.
- Ring-size values are AI estimates and have not been validated against a calibrated measurement benchmark.
- The backend function source is maintained outside this repository.
- Some Settings actions are informational demo placeholders rather than fully implemented product features.
- The deployed analysis endpoint must be protected against abuse and unexpected model usage before being used as a production service.

---

Built as a portfolio project to explore Expo Web, image-based workflows, Supabase Edge Functions, and AI-assisted analysis.